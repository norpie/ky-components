// Checks that the site documents the whole package: every name `src/lib/index.ts` exports is on
// some page, and every page's components, API names and example files exist. Run by
// `npm run check`.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { EXPORT_FILES, parseExports } from './plugins.js';

const lib = join(import.meta.dirname, '../src/lib');
const { docs } = await import('./src/docs.ts');

const indexSource = ts.createSourceFile(
	'index.ts',
	readFileSync(join(lib, 'index.ts'), 'utf8'),
	ts.ScriptTarget.Latest,
	true
);
/** @type {string[]} */
const exported = [];
for (const statement of indexSource.statements) {
	if (
		ts.isExportDeclaration(statement) &&
		statement.exportClause &&
		ts.isNamedExports(statement.exportClause)
	) {
		exported.push(...statement.exportClause.elements.map((element) => element.name.text));
	}
}

const components = new Set(
	readdirSync(lib)
		.filter((file) => file.endsWith('.svelte'))
		.map((file) => file.slice(0, -'.svelte'.length))
);
/** @type {Map<string, string>} */
const declarations = new Map();
for (const file of EXPORT_FILES) {
	for (const declaration of parseExports(readFileSync(join(lib, file), 'utf8'), file)) {
		declarations.set(declaration.name, file);
	}
}

/** @type {string[]} */
const problems = [];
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

if (problems.length > 0) {
	console.error(problems.join('\n'));
	process.exit(1);
}
console.log(`docs: ${exported.length} exports on ${docs.length} pages`);
