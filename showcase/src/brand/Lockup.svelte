<script lang="ts">
	import { cn } from 'ky-components';

	interface Props {
		/** A lockup as the assets build writes it, read with `?raw`. */
		svg: string;
		/** Sets the size by height. */
		class?: string;
	}

	let { svg, class: className }: Props = $props();

	// The file has its clear space around it and its own ink; here the cell gives both.
	const MARGIN = 20;
	let viewBox = $derived.by(() => {
		const [x, y, width, height] = (/viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 0 0')
			.split(' ')
			.map(Number);
		return `${x + MARGIN} ${y + MARGIN} ${width - 2 * MARGIN} ${height - 2 * MARGIN}`;
	});
	let shapes = $derived(
		svg
			.replace(/^[\s\S]*?<svg[^>]*>/, '')
			.replace(/<\/svg>\s*$/, '')
			.replace(/fill="#[0-9a-fA-F]+"/g, '')
	);
</script>

<svg {viewBox} fill="currentColor" aria-hidden="true" class={cn('h-8 shrink-0', className)}>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- a file of this repository -->
	{@html shapes}
</svg>
