import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import ts from 'typescript';
import { runnerImport } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { createCssVariablesTheme, createHighlighter } from 'shiki';

/**
 * Puts `themeBootScript` from the package into index.html, as a host's hooks.server.ts does.
 *
 * @param {string} repoRoot
 * @returns {import('vite').Plugin}
 */
export function themeBoot(repoRoot) {
	return {
		name: 'ky-theme-boot',
		async transformIndexHtml(html) {
			const { module } = await runnerImport(`${repoRoot}/src/lib/theme.svelte.ts`, {
				root: repoRoot,
				configFile: false,
				logLevel: 'silent',
				plugins: [svelte({ configFile: `${repoRoot}/svelte.config.js` })]
			});
			return html.replace('%ky.themeBoot%', module.themeBootScript);
		}
	};
}

/** @param {string} text */
const collapse = (text) => text.replace(/\s+/g, ' ').trim();

/**
 * @param {ts.Node} node
 * @returns {string}
 */
function docOf(node) {
	const docs = /** @type {{ jsDoc?: ts.JSDoc[] }} */ (node).jsDoc;
	const comment = docs?.at(-1)?.comment;
	return comment === undefined ? '' : collapse(ts.getTextOfJSDocComment(comment) ?? '');
}

/**
 * @typedef {{ name: string, type: string, optional: boolean, doc: string, default?: string, bindable: boolean }} PropInfo
 */

/**
 * Props of one component, read from its `<script lang="ts">` block.
 *
 * @param {string} source
 * @returns {{ props: PropInfo[], extends: string[], doc: string } | { error: string }}
 */
export function parseProps(source) {
	const block = /<script\b(?![^>]*\bmodule\b)[^>]*\blang="ts"[^>]*>([\s\S]*?)<\/script>/.exec(
		source
	);
	if (!block) return { error: 'no <script lang="ts"> block' };
	const sf = ts.createSourceFile('component.ts', block[1], ts.ScriptTarget.Latest, true);

	/** @type {Map<string, ts.InterfaceDeclaration | ts.TypeAliasDeclaration>} */
	const declared = new Map();
	/** @type {ts.VariableDeclaration | undefined} */
	let propsDeclaration;
	for (const statement of sf.statements) {
		if (ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) {
			declared.set(statement.name.text, statement);
		} else if (ts.isVariableStatement(statement)) {
			for (const declaration of statement.declarationList.declarations) {
				const init = declaration.initializer;
				if (
					init &&
					ts.isCallExpression(init) &&
					ts.isIdentifier(init.expression) &&
					init.expression.text === '$props'
				) {
					propsDeclaration = declaration;
				}
			}
		}
	}
	if (!propsDeclaration) return { props: [], extends: [], doc: '' };
	if (!propsDeclaration.type) return { error: '$props() has no type annotation' };

	/** @type {ts.TypeElement[]} */
	const members = [];
	/** @type {string[]} */
	const extended = [];
	let doc = '';

	/** @param {ts.TypeNode} type */
	const collect = (type) => {
		if (ts.isTypeLiteralNode(type)) {
			members.push(...type.members);
		} else if (ts.isIntersectionTypeNode(type)) {
			type.types.forEach(collect);
		} else if (ts.isParenthesizedTypeNode(type)) {
			collect(type.type);
		} else if (ts.isTypeReferenceNode(type)) {
			const target = ts.isIdentifier(type.typeName) ? declared.get(type.typeName.text) : undefined;
			if (!target) {
				extended.push(collapse(type.getText(sf)));
			} else if (ts.isInterfaceDeclaration(target)) {
				doc ||= docOf(target);
				members.push(...target.members);
				for (const clause of target.heritageClauses ?? []) {
					extended.push(...clause.types.map((t) => collapse(t.getText(sf))));
				}
			} else {
				doc ||= docOf(target);
				collect(target.type);
			}
		} else {
			extended.push(collapse(type.getText(sf)));
		}
	};
	collect(propsDeclaration.type);

	/** @type {Map<string, { default?: string, bindable: boolean }>} */
	const defaults = new Map();
	const pattern = propsDeclaration.name;
	if (ts.isObjectBindingPattern(pattern)) {
		for (const element of pattern.elements) {
			if (element.dotDotDotToken) continue;
			const key = element.propertyName ?? element.name;
			if (!ts.isIdentifier(key) && !ts.isStringLiteral(key)) continue;
			let init = element.initializer;
			let bindable = false;
			if (
				init &&
				ts.isCallExpression(init) &&
				ts.isIdentifier(init.expression) &&
				init.expression.text === '$bindable'
			) {
				bindable = true;
				init = init.arguments[0];
			}
			defaults.set(key.text, { default: init ? collapse(init.getText(sf)) : undefined, bindable });
		}
	}

	/** @type {PropInfo[]} */
	const props = [];
	for (const member of members) {
		if (!ts.isPropertySignature(member) && !ts.isMethodSignature(member)) continue;
		if (!ts.isIdentifier(member.name) && !ts.isStringLiteral(member.name)) continue;
		const name = member.name.text;
		const found = defaults.get(name);
		/** @type {PropInfo} */
		const info = {
			name,
			type: collapse(
				ts.isPropertySignature(member) && member.type
					? member.type.getText(sf)
					: member.getText(sf).slice(member.name.getText(sf).length)
			),
			optional: member.questionToken !== undefined,
			doc: docOf(member),
			bindable: found?.bindable ?? false
		};
		if (found?.default !== undefined) info.default = found.default;
		props.push(info);
	}
	return { props, extends: extended, doc };
}

/** @param {string} value */
const tidy = (value) => collapse(value).replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');

/** @param {string} comment */
const cleanComment = (comment) =>
	comment
		.split('\n')
		.map((line) => line.replace(/^\s*\*?\s?/, '').trimEnd())
		.join('\n')
		.trim()
		.split(/\n{2,}/)
		.map(collapse)
		.join('\n\n');

/** @param {string} name */
function kindOf(name) {
	if (name.startsWith('transition-duration-')) return 'duration';
	return name.split('-')[0] ?? 'other';
}

/**
 * Every `@theme` block of a stylesheet: each declaration with the comment above it.
 *
 * @param {string} css
 */
export function parseTokens(css) {
	let body = '';
	for (const theme of css.matchAll(/@theme(?:\s+[a-z]+)*\s*\{/g)) {
		const open = theme.index + theme[0].length - 1;
		let depth = 0;
		for (let i = open; i < css.length; i++) {
			if (css[i] === '{') depth++;
			if (css[i] === '}' && --depth === 0) {
				body += css.slice(open + 1, i);
				break;
			}
		}
	}

	/** @type {{ name: string, value: string, comment: string, kind: string, lineHeight?: string }[]} */
	const tokens = [];
	const pattern = /\/\*([\s\S]*?)\*\/|(--[\w*-]+)\s*:\s*([^;]+);/g;
	let comment = '';
	for (const match of body.matchAll(pattern)) {
		if (match[1] !== undefined) {
			comment = cleanComment(match[1]);
			continue;
		}
		const name = match[2].slice(2);
		const value = tidy(match[3]);
		if (name.endsWith('-*')) continue;
		const lineHeight = /^(text-.+)--line-height$/.exec(name);
		if (lineHeight) {
			const owner = tokens.find((t) => t.name === lineHeight[1]);
			if (owner) owner.lineHeight = value;
			continue;
		}
		tokens.push({ name, value, comment, kind: kindOf(name) });
		comment = '';
	}
	return tokens;
}

/** @param {string} css */
const withoutComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/**
 * The `--ky-*` values a theme file sets.
 *
 * @param {string} css
 */
export function parseThemeValues(css) {
	return new Map(
		[...withoutComments(css).matchAll(/(--ky-[\w-]+)\s*:\s*([^;]+);/g)].map(
			(match) => /** @type {[string, string]} */ ([match[1], tidy(match[2])])
		)
	);
}

/**
 * The `var(--ky-*)` reads in `text`, outermost only: a read inside another's fallback is in
 * that fallback.
 *
 * @param {string} text
 */
function kyReferences(text) {
	/** @type {{ start: number, end: number, name: string, fallback?: string }[]} */
	const found = [];
	const pattern = /var\(\s*(--ky-[\w-]+)\s*/g;
	for (let match = pattern.exec(text); match; match = pattern.exec(text)) {
		let depth = 1;
		let end = pattern.lastIndex;
		for (; end < text.length; end++) {
			if (text[end] === '(') depth++;
			if (text[end] === ')' && --depth === 0) break;
		}
		const rest = text.slice(pattern.lastIndex, end);
		const fallback = rest.startsWith(',') ? rest.slice(1).trim() : undefined;
		found.push({ start: match.index, end: end + 1, name: match[1], fallback });
		pattern.lastIndex = end + 1;
	}
	return found;
}

/**
 * Every `--ky-*` name a stylesheet reads, and whether some read of it has no fallback.
 *
 * @param {string} css
 */
export function parseThemeReads(css) {
	/** @type {Map<string, { required: boolean }>} */
	const reads = new Map();
	/** @param {string} text */
	const collect = (text) => {
		for (const { name, fallback } of kyReferences(text)) {
			const required = fallback === undefined || (reads.get(name)?.required ?? false);
			reads.set(name, { required });
			if (fallback !== undefined) collect(fallback);
		}
	};
	collect(withoutComments(css));
	return reads;
}

/**
 * `value` as a theme leaves it: each `var(--ky-*)` replaced by the theme's value, or by the
 * fallback where the theme sets none.
 *
 * @param {string} value
 * @param {Map<string, string>} theme
 * @returns {string}
 */
function applyTheme(value, theme) {
	let result = '';
	let last = 0;
	for (const { start, end, name, fallback } of kyReferences(value)) {
		const replacement =
			theme.get(name) ??
			(fallback === undefined ? value.slice(start, end) : applyTheme(fallback, theme));
		result += value.slice(last, start) + replacement;
		last = end;
	}
	return result + value.slice(last);
}

/**
 * Each `@custom-variant` written as a media query, with the comment above it.
 *
 * @param {string} css
 */
export function parseVariants(css) {
	const pattern =
		/(?:\/\*((?:(?!\*\/)[\s\S])*)\*\/\s*)?@custom-variant\s+([\w-]+)\s*\{\s*@media\s+([^{]+)\{/g;
	return [...css.matchAll(pattern)].map((match) => ({
		name: match[2],
		query: collapse(match[3]),
		comment: cleanComment(match[1] ?? '')
	}));
}

/**
 * Exported declarations of a module, each with its JSDoc and source text. Of a function that is its
 * signature.
 *
 * @param {string} source
 * @param {string} file
 */
export function parseExports(source, file) {
	const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
	/** @type {{ file: string, name: string, kind: string, doc: string, source: string }[]} */
	const found = [];
	for (const statement of sf.statements) {
		if (!ts.canHaveModifiers(statement)) continue;
		if (!ts.getModifiers(statement)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
		let name;
		let kind;
		if (ts.isInterfaceDeclaration(statement)) [name, kind] = [statement.name.text, 'interface'];
		else if (ts.isTypeAliasDeclaration(statement)) [name, kind] = [statement.name.text, 'type'];
		else if (ts.isFunctionDeclaration(statement) && statement.name)
			[name, kind] = [statement.name.text, 'function'];
		else if (ts.isVariableStatement(statement)) {
			const declaration = statement.declarationList.declarations[0];
			if (ts.isIdentifier(declaration.name)) [name, kind] = [declaration.name.text, 'const'];
		}
		if (!name || !kind) continue;
		const body = ts.isFunctionDeclaration(statement) ? statement.body : undefined;
		const text = body
			? `${source.slice(statement.getStart(sf), body.getStart(sf)).trimEnd()};`
			: statement.getText(sf);
		found.push({ file, name, kind, doc: docOf(statement), source: text });
	}
	return found;
}

const codeTheme = createCssVariablesTheme({
	name: 'ky-code',
	variablePrefix: '--code-',
	variableDefaults: {},
	fontStyle: true
});

/** @type {Promise<import('shiki').Highlighter> | undefined} */
let highlighter;

/**
 * Shiki's HTML for `code`, coloured by the `--code-*` variables in app.css.
 *
 * @param {string} code
 * @param {string} lang
 */
async function highlight(code, lang) {
	highlighter ??= createHighlighter({
		themes: [codeTheme],
		langs: ['svelte', 'ts', 'js', 'css', 'sh']
	});
	return (await highlighter).codeToHtml(code, { lang, theme: 'ky-code' });
}

/**
 * Serves a file imported with a `?highlight` query as `{ source, html }`: its trimmed text and
 * the highlighted HTML, made at build time so the browser ships no highlighter. Import it as
 * `x.svelte?highlight&raw`: without `raw` the Svelte plugin compiles this module's output as a
 * component, and the CSS plugin takes a `.css` one as a stylesheet.
 *
 * @returns {import('vite').Plugin}
 */
export function highlightFiles() {
	return {
		name: 'ky-highlight',
		enforce: 'pre',
		async load(id) {
			const [file, query = ''] = id.split('?');
			if (!/(^|&)highlight(&|$)/.test(query)) return undefined;
			this.addWatchFile(file);
			const source = readFileSync(file, 'utf8').trim();
			const html = await highlight(source, file.split('.').pop() ?? 'ts');
			return `export default ${JSON.stringify({ source, html })};`;
		}
	};
}

const PROPS = 'virtual:ky-props';
const TOKENS = 'virtual:ky-tokens';
const TYPES = 'virtual:ky-types';
const VARIANTS = 'virtual:ky-variants';
const virtualIds = [PROPS, TOKENS, TYPES, VARIANTS];

export const THEMES = /** @type {const} */ (['ky', 'neutral']);

/** The non-component files whose exports `virtual:ky-types` carries, in any library folder. */
const EXPORT_FILES = [
	'types.ts',
	'services.ts',
	'axes.ts',
	'candles.ts',
	'cn.ts',
	'button.ts',
	'iconButton.ts',
	'draft.svelte.ts',
	'theme.svelte.ts',
	'toast.svelte.ts',
	'load.svelte.ts',
	'form.svelte.ts',
	'search.svelte.ts',
	'backStack.ts',
	'restoreScroll.ts',
	'longPress.ts',
	'motion.svelte.ts',
	'confirm.svelte.ts',
	'groupMessages.ts'
];

/**
 * The names of the package's modules: the folders of `src/lib` with an `index.ts`.
 *
 * @param {string} lib
 */
export function libModules(lib) {
	return readdirSync(lib, { withFileTypes: true })
		.filter((entry) => entry.isDirectory() && existsSync(join(lib, entry.name, 'index.ts')))
		.map((entry) => entry.name);
}

/** @param {string} lib */
const libFolders = (lib) => [lib, ...libModules(lib).map((name) => join(lib, name))];

/**
 * Every component of the core and the modules.
 *
 * @param {string} lib
 */
export function componentFiles(lib) {
	return libFolders(lib).flatMap((folder) =>
		readdirSync(folder)
			.filter((file) => file.endsWith('.svelte'))
			.map((file) => ({ name: basename(file, '.svelte'), path: join(folder, file) }))
	);
}

/**
 * Every file of `EXPORT_FILES` in the core and the modules, relative to `lib`.
 *
 * @param {string} lib
 */
export function exportFiles(lib) {
	return libFolders(lib).flatMap((folder) =>
		EXPORT_FILES.map((name) => join(folder, name))
			.filter((path) => existsSync(path))
			.map((path) => relative(lib, path))
	);
}

/**
 * Virtual modules carrying data read from `src/lib`: component props, the `@theme` tokens, the
 * custom variants and the exported types. Each is reloaded when a file it read changes.
 *
 * @param {string} repoRoot
 * @returns {import('vite').Plugin}
 */
export function kyData(repoRoot) {
	const lib = join(repoRoot, 'src/lib');

	/** @param {string} id */
	const generate = async (id) => {
		if (id === PROPS) {
			/** @type {Record<string, unknown>} */
			const result = {};
			for (const { name, path } of componentFiles(lib)) {
				try {
					result[name] = parseProps(readFileSync(path, 'utf8'));
				} catch (error) {
					result[name] = { error: String(error) };
				}
			}
			return result;
		}
		const css = (/** @type {string} */ file) => readFileSync(join(lib, file), 'utf8');
		if (id === TOKENS) {
			const themes = THEMES.map(
				(name) => /** @type {const} */ ([name, parseThemeValues(css(`themes/${name}.css`))])
			);
			const tokens = [
				...parseTokens(css('tokens.css')),
				...parseTokens(css('styles.css')).map((token) => ({ ...token, deprecated: true }))
			];
			return tokens.map(({ value, ...token }) => ({
				...token,
				values: Object.fromEntries(themes.map(([name, set]) => [name, applyTheme(value, set)]))
			}));
		}
		if (id === VARIANTS) return parseVariants(css('tokens.css'));
		const declarations = exportFiles(lib).flatMap((file) =>
			parseExports(readFileSync(join(lib, file), 'utf8'), file)
		);
		return Promise.all(
			declarations.map(async (d) => ({ ...d, html: await highlight(d.source, 'ts') }))
		);
	};

	/** @param {string} file */
	const affects = (file) => {
		if (!file.startsWith(`${lib}/`)) return [];
		if (file.endsWith('.svelte')) return [PROPS];
		if (file === `${lib}/tokens.css`) return [TOKENS, VARIANTS];
		if (file === `${lib}/styles.css`) return [TOKENS];
		if (file.startsWith(`${lib}/themes/`) && file.endsWith('.css')) return [TOKENS];
		if (EXPORT_FILES.some((name) => file.endsWith(`/${name}`))) return [TYPES];
		return [];
	};

	return {
		name: 'ky-data',
		resolveId(id) {
			return virtualIds.includes(id) ? `\0${id}` : undefined;
		},
		async load(id) {
			if (!id.startsWith('\0') || !virtualIds.includes(id.slice(1))) return undefined;
			for (const folder of libFolders(lib)) {
				for (const entry of readdirSync(folder, { withFileTypes: true })) {
					if (entry.isFile()) this.addWatchFile(join(folder, entry.name));
				}
			}
			for (const name of THEMES) this.addWatchFile(join(lib, `themes/${name}.css`));
			return `export default ${JSON.stringify(await generate(id.slice(1)))};`;
		},
		hotUpdate({ file, modules }) {
			if (this.environment.name !== 'client') return;
			const extra = affects(file).flatMap((id) => {
				const mod = this.environment.moduleGraph.getModuleById(`\0${id}`);
				if (!mod) return [];
				this.environment.moduleGraph.invalidateModule(mod);
				return [mod];
			});
			if (extra.length === 0) return;
			return [...modules, ...extra];
		}
	};
}
