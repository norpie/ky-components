import { runnerImport } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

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
