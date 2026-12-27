import svelte from 'eslint-plugin-svelte';
import { defineConfig } from 'eslint/config';
import ky from 'ky-components/eslint.js';

export default defineConfig(
	svelte.configs.recommended,
	ky.configs.recommended
	// and the rest of the app's own config
);
