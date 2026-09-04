/** @type {import("prettier").Config} */
const config = {
	useTabs: true,
	singleQuote: true,
	trailingComma: 'none',
	printWidth: 100,
	// Markup here is tables, panels and forms, where whitespace between elements never
	// carries meaning. The default `css` sensitivity produces `></td><td` chains that are
	// unreadable in exactly the files that need reading.
	htmlWhitespaceSensitivity: 'ignore',
	plugins: ['prettier-plugin-svelte', 'prettier-plugin-tailwindcss'],
	overrides: [{ files: '*.svelte', options: { parser: 'svelte' } }],
	tailwindStylesheet: './src/tailwind.css'
};

export default config;
