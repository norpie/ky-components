import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// No `@sveltejs/kit` type annotation here: this package does not depend on SvelteKit, and
// svelte-package reads only `preprocess` and `compilerOptions` from this file.
export default {
	preprocess: vitePreprocess(),
	compilerOptions: {
		// Every component here is written in runes. There is no legacy mode to fall back to
		// and no version of this package that should compile as if there were.
		runes: true,
		// What replaces `{@const}` came long after 5.33, the oldest Svelte the package allows.
		warningFilter: (warning) => warning.code !== 'const_tag_deprecated'
	}
};
