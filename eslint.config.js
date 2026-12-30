import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';
import ky from './src/lib/eslint.js';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	ts.configs.recommended,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			// typescript-eslint strongly recommend that you do not use the no-undef lint rule on
			// TypeScript projects.
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},
	{
		files: ['src/lib/**/*.svelte'],
		rules: {
			'no-restricted-syntax': [
				'error',
				{
					selector:
						':matches(FunctionDeclaration, FunctionExpression, ArrowFunctionExpression) > Identifier.params[optional=true], SvelteSnippetBlock > Identifier[optional=true]',
					message:
						'Older versions of Svelte can leave the `?` in the JavaScript it writes. Use `| undefined`, with a default where it may be left out.'
				}
			]
		}
	},
	{
		files: ['showcase/src/**/*.{svelte,ts}'],
		extends: [ky.configs.recommended],
		// This site is an article around the parts, with headings and tables of its own.
		rules: { 'ky/components': 'off' }
	}
);
