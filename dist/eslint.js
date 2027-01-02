/**
 * ESLint rules for an application that uses the library, for ESLint 9 and later with
 * eslint-plugin-svelte. They find what an application writes by hand where the library has a part or
 * a token for it. All are warnings.
 *
 *     import ky from 'ky-components/eslint.js';
 *     export default defineConfig(..., svelte.configs.recommended, ky.configs.recommended);
 *
 * This runs in Node, so nothing here may import from the rest of the library.
 */

/** @typedef {import('eslint').Rule.RuleModule} RuleModule */

/**
 * A class with its variants, such as `md:hover:bg-surface/50`.
 * @param {string} token
 */
function parseClass(token) {
	let depth = 0;
	let start = 0;
	const variants = [];
	for (let i = 0; i < token.length; i++) {
		if (token[i] === '[' || token[i] === '(') depth++;
		else if (token[i] === ']' || token[i] === ')') depth--;
		else if (token[i] === ':' && depth === 0) {
			variants.push(token.slice(start, i));
			start = i + 1;
		}
	}
	return { variants, utility: token.slice(start).replace(/^!|!$/g, '') };
}

const colored =
	'(?:text|bg|border(?:-[xytrblse])?|ring|outline|fill|stroke|divide|from|via|to|decoration|accent|caret|shadow|placeholder)';
const palette =
	'(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)';
const oldColor = new RegExp(`^${colored}-(surface|purple(?:-hover|-ink|-soft)?)(?:/.+)?$`);
const paletteColor = new RegExp(`^${colored}-${palette}-\\d{2,3}(?:/.+)?$`);
const rawColor = new RegExp(
	`^${colored}-\\[(?:color:)?(?:#|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\\((?!from_var\\())`
);

/**
 * What is wrong with one class, as a message id with its data.
 * @param {string} token
 * @returns {{ messageId: string, data: Record<string, string> } | undefined}
 */
function checkClass(token) {
	const { variants, utility } = parseClass(token);
	const old = oldColor.exec(utility);
	if (old) {
		const name =
			old[1] === 'surface'
				? 'chrome'
				: old[1] === 'purple' && utility.startsWith('text-')
					? 'accent-ink'
					: old[1].replace('purple', 'accent');
		return { messageId: 'renamed', data: { token, name: utility.replace(old[1], name) } };
	}
	if (/^rounded(?:-[a-z]{1,2})?-soft$/.test(utility)) {
		return { messageId: 'renamed', data: { token, name: utility.replace('soft', 'control') } };
	}
	if (paletteColor.test(utility)) return { messageId: 'palette', data: { token } };
	if (rawColor.test(utility)) return { messageId: 'color', data: { token } };
	// In em it follows the text around it, which no step of the scale does.
	if (/^text-\[(?:length:)?[\d.]+(?:px|rem)\]$/.test(utility)) {
		return { messageId: 'textSize', data: { token } };
	}
	if (variants.includes('dark')) return { messageId: 'dark', data: { token } };
	if (
		/^text-ink-faint(?:\/.+)?$/.test(utility) &&
		!variants.some((name) => name.includes('disabled'))
	) {
		return { messageId: 'faint', data: { token } };
	}
	return undefined;
}

/** @type {RuleModule} */
const classes = {
	meta: {
		type: 'suggestion',
		docs: { description: 'Use the tokens, by their current names' },
		schema: [],
		messages: {
			renamed: '`{{token}}` is an old name. Use `{{name}}`.',
			palette: "`{{token}}` draws nothing: Tailwind's own colours are cleared. Use a token.",
			color: '`{{token}}` is a colour of its own, which no theme can change. Use a token.',
			textSize: '`{{token}}` is outside the type scale. Use a size from `text-2xs` to `text-5xl`.',
			dark: '`{{token}}`: tokens already follow the colour scheme. Use one without `dark:`.',
			faint: '`{{token}}` is too faint to read and is for disabled text only. Use `text-ink-muted`.'
		}
	},
	create(context) {
		/**
		 * Whether a class is for a disabled state chosen in script, as in `disabled ? '…' : '…'`.
		 * @param {any} node
		 */
		function forDisabled(node) {
			const { parent } = node;
			let test;
			if (node.type === 'SvelteDirective') test = node.expression;
			else if (parent?.type === 'ConditionalExpression') test = parent.test;
			else if (parent?.type === 'LogicalExpression') test = parent.left;
			return Boolean(test) && /disabled|enabled/i.test(context.sourceCode.getText(test));
		}
		/** @param {any} node @param {string} text */
		function check(node, text) {
			// One report per string, or a long class list repeats itself.
			const seen = new Set();
			for (const token of text.split(/\s+/)) {
				if (seen.has(token)) continue;
				seen.add(token);
				const problem = checkClass(token);
				if (!problem || (problem.messageId === 'faint' && forDisabled(node))) continue;
				context.report({ node, ...problem });
			}
		}
		return /** @type {any} */ ({
			/** @param {any} node */
			SvelteLiteral: (node) => check(node, node.value),
			/** @param {any} node */
			Literal(node) {
				if (typeof node.value === 'string') check(node, node.value);
			},
			/** @param {any} node */
			TemplateElement: (node) => check(node, node.value.cooked ?? ''),
			/** @param {any} node */
			SvelteDirective(node) {
				if (node.kind === 'Class') check(node, node.key.name.name);
			}
		});
	}
};

/** @type {Record<string, string>} */
const parts = {
	textarea: '`Textarea`',
	select: '`Select` or `NativeSelect`',
	table: '`Table`',
	dialog: '`Modal` or `Sheet`',
	meter: '`Meter`',
	progress: '`Meter`'
};

/** @type {Record<string, string>} */
const inputs = {
	checkbox: '`Checkbox` or `Switch`',
	radio: '`RadioGroup`',
	range: '`Slider`',
	file: '`FileInput`',
	search: '`SearchField`',
	submit: '`Button`',
	button: '`Button`',
	reset: '`Button`',
	image: '`Button`'
};

/**
 * The text of a static attribute, `''` for one without a value, undefined for one that isn't there
 * or is computed.
 * @param {any} element
 * @param {string} name
 * @returns {string | undefined}
 */
function attribute(element, name) {
	const found = element.startTag.attributes.find(
		(/** @type {any} */ item) => item.type === 'SvelteAttribute' && item.key.name === name
	);
	if (!found) return undefined;
	const literal = found.value.every((/** @type {any} */ part) => part.type === 'SvelteLiteral');
	return literal ? found.value.map((/** @type {any} */ part) => part.value).join('') : undefined;
}

/**
 * Whether an attribute's value is known only at run time, as in `type={type}` or `{type}`.
 * @param {any} element
 * @param {string} name
 */
function computed(element, name) {
	return (
		attribute(element, name) === undefined &&
		element.startTag.attributes.some((/** @type {any} */ item) => item.key?.name === name)
	);
}

/**
 * Whether a button's classes draw one of the library's: a fill, a border or a fixed size. A row, a
 * card or a name that can be pressed is the application's own.
 * @param {string[]} list
 */
function drawsButton(list) {
	return (
		list.some((name) => /^(?:border|bg-|size-)/.test(name)) &&
		!list.some((name) => ['w-full', 'text-left', 'absolute', 'fixed'].includes(name))
	);
}

/** @type {RuleModule} */
const components = {
	meta: {
		type: 'suggestion',
		docs: { description: "Use the library's part instead of the bare element" },
		schema: [],
		messages: {
			part: "`<{{element}}>` by hand. Use the library's {{part}}.",
			title: '`<h1>` by hand. `PageHeader` and `SettingsLayout` draw the page title.',
			heading:
				'A heading with a size of its own. `Section`, `SettingsSection` and `Panel` draw theirs.',
			page: 'A page wrapper by hand. `Page` has the padding, the gap and the container.'
		}
	},
	create(context) {
		return /** @type {any} */ ({
			/** @param {any} node */
			SvelteElement(node) {
				if (node.kind !== 'html') return;
				const element = node.name.name;
				const report = (/** @type {string} */ messageId, data = {}) =>
					context.report({ node: node.startTag, messageId, data });
				const list = (attribute(node, 'class') ?? '').split(/\s+/);

				if (element === 'input') {
					if (computed(node, 'type')) return;
					const type = attribute(node, 'type') ?? 'text';
					if (type === 'hidden') return;
					report('part', { element, part: inputs[type] ?? '`Input`' });
				} else if (element === 'h1') {
					if (!list.includes('sr-only')) report('title');
				} else if (/^h[2-6]$/.test(element)) {
					if (list.some((name) => /^text-(?:\d?x[sl]|sm|base|lg|\[)/.test(name))) report('heading');
				} else if (element === 'button') {
					if (drawsButton(list)) report('part', { element, part: '`Button` or `IconButton`' });
				} else if (Object.hasOwn(parts, element)) {
					report('part', { element, part: parts[element] });
				} else if (
					list.includes('@container') &&
					list.includes('flex-col') &&
					list.some((name) => /^p[xy]?-/.test(name))
				) {
					report('page');
				}
			}
		});
	}
};

/** @type {Record<string, string>} */
const dialogs = {
	alert: '`toast` or `Alert`',
	confirm: "the library's `confirm()`",
	prompt: '`Modal` with a `Field`'
};

/** @type {RuleModule} */
const browserDialogs = {
	meta: {
		type: 'suggestion',
		docs: { description: "Use the library's dialogs instead of the browser's" },
		schema: [],
		messages: { dialog: "The browser's own `{{name}}()`. Use {{part}}." }
	},
	create(context) {
		return {
			CallExpression(node) {
				const { callee } = node;
				const direct = callee.type === 'Identifier';
				const id = direct
					? callee
					: callee.type === 'MemberExpression' &&
						  !callee.computed &&
						  callee.object.type === 'Identifier' &&
						  (callee.object.name === 'window' || callee.object.name === 'globalThis')
						? callee.property
						: undefined;
				if (id?.type !== 'Identifier' || !Object.hasOwn(dialogs, id.name)) return;
				if (direct) {
					// A name the file declares or imports, such as the library's `confirm`, isn't the browser's.
					/** @type {import('eslint').Scope.Scope | null} */
					let scope = context.sourceCode.getScope(node);
					for (; scope; scope = scope.upper) {
						if (scope.set.get(id.name)?.defs.length) return;
					}
				}
				context.report({
					node,
					messageId: 'dialog',
					data: { name: id.name, part: dialogs[id.name] }
				});
			}
		};
	}
};

/** @type {Record<string, string>} */
const moved = {
	OrderBook: 'ky-components/market',
	BookLevel: 'ky-components/market',
	BookSide: 'ky-components/market',
	ServiceSwitcher: 'ky-components/ky',
	serviceUrl: 'ky-components/ky',
	PageLocation: 'ky-components/ky',
	Service: 'ky-components/ky'
};

/** @type {RuleModule} */
const imports = {
	meta: {
		type: 'suggestion',
		docs: { description: 'Import each part from where it is now' },
		schema: [],
		messages: {
			moved: '`{{name}}` is in `{{module}}` now.',
			toast: "The library has `toast` and `Toaster`, in the theme's colours."
		}
	},
	create(context) {
		return {
			ImportDeclaration(node) {
				if (node.source.value === 'svelte-sonner') {
					context.report({ node, messageId: 'toast' });
				}
				if (node.source.value !== 'ky-components') return;
				for (const item of node.specifiers) {
					if (item.type !== 'ImportSpecifier' || item.imported.type !== 'Identifier') continue;
					const { name } = item.imported;
					if (Object.hasOwn(moved, name)) {
						context.report({
							node: item,
							messageId: 'moved',
							data: { name, module: moved[name] }
						});
					}
				}
			}
		};
	}
};

/** @type {import('eslint').ESLint.Plugin} */
const plugin = {
	meta: { name: 'ky-components' },
	rules: { classes, components, 'browser-dialogs': browserDialogs, imports }
};

/** @type {import('eslint').Linter.Config} */
const recommended = {
	name: 'ky-components/recommended',
	plugins: { ky: plugin },
	rules: {
		'ky/classes': 'warn',
		'ky/components': 'warn',
		'ky/browser-dialogs': 'warn',
		'ky/imports': 'warn'
	}
};

/** @type {import('eslint').ESLint.Plugin & { configs: { recommended: import('eslint').Linter.Config } }} */
const ky = { ...plugin, configs: { recommended } };
export default ky;
