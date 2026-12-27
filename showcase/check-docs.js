// Checks that the site documents the whole package: every name `src/lib/index.ts` or a module's
// `index.ts` exports is on some page, and every page's components, API names and example files
// exist. Also that the module folders and package.json's `exports` name the same modules, and that
// the themes set the same names and that these match what `tokens.css` reads. Run by
// `npm run check`.
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';
import {
	THEMES,
	componentFiles,
	exportFiles,
	libModules,
	parseExports,
	parseThemeReads,
	parseThemeValues
} from './plugins.js';

const lib = join(import.meta.dirname, '../src/lib');
const { docs } = await import('./src/docs.ts');
const modules = libModules(lib);

/** @param {string} file */
function exportedNames(file) {
	const source = ts.createSourceFile(
		file,
		readFileSync(join(lib, file), 'utf8'),
		ts.ScriptTarget.Latest,
		true
	);
	return source.statements.flatMap((statement) =>
		ts.isExportDeclaration(statement) &&
		statement.exportClause &&
		ts.isNamedExports(statement.exportClause)
			? statement.exportClause.elements.map((element) => element.name.text)
			: []
	);
}

const exported = new Set(
	['index.ts', ...modules.map((name) => `${name}/index.ts`)].flatMap(exportedNames)
);

/** @type {string[]} */
const problems = [];

/** @type {Map<string, string>} */
const components = new Map();
for (const { name, path } of componentFiles(lib)) {
	const other = components.get(name);
	if (other) problems.push(`two components named ${name}: ${other} and ${relative(lib, path)}`);
	components.set(name, relative(lib, path));
}

const { exports } = JSON.parse(readFileSync(join(import.meta.dirname, '../package.json'), 'utf8'));
const entries = Object.keys(exports)
	.filter((key) => key !== '.' && !key.endsWith('.css'))
	.map((key) => key.slice('./'.length));
for (const name of modules) {
	if (!entries.includes(name)) problems.push(`module ${name} has no exports entry in package.json`);
}
for (const name of entries) {
	if (!modules.includes(name)) problems.push(`exports entry ${name} has no module folder`);
}

/** @type {Map<string, string>} */
const declarations = new Map();
for (const file of exportFiles(lib)) {
	for (const declaration of parseExports(readFileSync(join(lib, file), 'utf8'), file)) {
		declarations.set(declaration.name, file);
	}
}

const covered = new Set();
const slugs = new Set();
for (const doc of docs) {
	if (slugs.has(doc.slug)) problems.push(`duplicate slug ${doc.slug}`);
	slugs.add(doc.slug);
	for (const name of doc.components) {
		if (!components.has(name)) problems.push(`${doc.slug}: no component ${name}`);
		covered.add(name);
	}
	for (const name of doc.api ?? []) {
		if (!declarations.has(name)) problems.push(`${doc.slug}: no exported declaration ${name}`);
		covered.add(name);
	}
	for (const file of doc.apiFiles ?? []) {
		for (const [name, from] of declarations) if (from === file) covered.add(name);
	}
	for (const example of doc.examples) {
		const path = join(import.meta.dirname, 'src/examples', doc.slug, `${example.file}.svelte`);
		if (!existsSync(path)) problems.push(`${doc.slug}: missing example ${example.file}`);
	}
}
for (const name of exported) {
	if (!covered.has(name)) problems.push(`exported but on no page: ${name}`);
}

const reads = parseThemeReads(readFileSync(join(lib, 'tokens.css'), 'utf8'));
const themes = THEMES.map((name) => ({
	file: `themes/${name}.css`,
	values: parseThemeValues(readFileSync(join(lib, `themes/${name}.css`), 'utf8'))
}));
for (const { file, values } of themes) {
	for (const other of themes) {
		for (const name of other.values.keys()) {
			if (!values.has(name))
				problems.push(`${file}: does not set ${name}, which ${other.file} sets`);
		}
	}
	for (const [name, { required }] of reads) {
		if (required && !values.has(name)) {
			problems.push(`${file}: does not set ${name}, which tokens.css reads without a fallback`);
		}
	}
	for (const name of values.keys()) {
		if (!reads.has(name)) problems.push(`${file}: sets ${name}, which tokens.css does not read`);
	}
}

if (problems.length > 0) {
	console.error(problems.join('\n'));
	process.exit(1);
}
console.log(`docs: ${exported.size} exports on ${docs.length} pages`);
