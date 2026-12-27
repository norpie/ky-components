import type { Component } from 'svelte';

const files = import.meta.glob<{ default: Component }>('../examples/**/*.svelte');

/** Loads one example. Not eager, so that each is a chunk of its own. */
export function exampleLoader(slug: string, file: string) {
	return files[`../examples/${slug}/${file}.svelte`];
}
