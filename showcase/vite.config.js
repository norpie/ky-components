import tailwindcss from '@tailwindcss/vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { highlightFiles, kyData, themeBoot } from './plugins.js';

const repoRoot = realpathSync(resolve(import.meta.dirname, '..'));

export default defineConfig({
	root: import.meta.dirname,
	resolve: {
		// The package renders from source, so examples import it the way a host does.
		alias: [
			{ find: /^ky-components\/styles\.css$/, replacement: `${repoRoot}/src/lib/styles.css` },
			{ find: /^ky-components$/, replacement: `${repoRoot}/src/lib/index.ts` },
			{
				find: /^ky-components\/ky\/favicon\.svg$/,
				replacement: `${repoRoot}/src/lib/ky/brand/favicon.svg`
			},
			{ find: /^ky-components\/([\w-]+)$/, replacement: `${repoRoot}/src/lib/$1/index.ts` }
		]
	},
	build: { outDir: 'dist', emptyOutDir: true },
	server: {
		host: '127.0.0.1',
		port: 5175,
		strictPort: true,
		// No `hmr` settings: the client opens its socket on the page's own scheme, host and port, which
		// works both directly and through a TLS proxy. A `clientPort` would break the direct case and
		// turn off Vite's fallback.
		// The library source sits outside the site's root. Named by real path so a worktree, whose
		// relative path differs, is allowed too.
		fs: { allow: [repoRoot] }
	},
	plugins: [
		highlightFiles(),
		tailwindcss(),
		svelte({ configFile: `${repoRoot}/svelte.config.js` }),
		themeBoot(repoRoot),
		kyData(repoRoot)
	]
});
