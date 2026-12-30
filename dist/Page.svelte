<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	type Width = 'narrow' | 'default' | 'wide';
	type Gap = 'default' | 'tight';

	interface Props {
		/**
		 * The widest the column gets: 48rem for `narrow`, 70rem for `default`, no limit for `wide`. It
		 * is centred.
		 */
		width?: Width;
		/** Between the page's parts. `tight` is for a list page. */
		gap?: Gap;
		/** `main` for a page outside `AppShell`, which already has a `main`. */
		as?: 'div' | 'main';
		/**
		 * The page's parts, one under the other. The column is a container, so `@md:` and the other
		 * container queries in it measure the column rather than the window.
		 */
		children: Snippet;
		/** On the column. */
		class?: string;
	}

	let {
		width = 'default',
		gap = 'default',
		as = 'div',
		children,
		class: className
	}: Props = $props();

	const widths: Record<Width, string> = {
		narrow: 'max-w-3xl',
		default: 'max-w-[70rem]',
		wide: ''
	};
	const gaps: Record<Gap, string> = { default: 'gap-8', tight: 'gap-4' };
</script>

<!-- The padding keeps clear of what a phone's notch and gesture bar cover. A bar above the page
     that already covers the notch sets `--spacing-safe-top: 0px` on what is under it, or the page
     leaves room for it a second time. -->
<svelte:element
	this={as}
	class="flex min-h-full flex-col pt-[calc(--spacing(5)+var(--spacing-safe-top))] pr-[max(--spacing(4),var(--spacing-safe-right))] pb-[calc(--spacing(8)+var(--spacing-safe-bottom))] pl-[max(--spacing(4),var(--spacing-safe-left))] md:pt-[calc(--spacing(9)+var(--spacing-safe-top))] md:pr-[max(--spacing(8),var(--spacing-safe-right))] md:pb-[calc(--spacing(10)+var(--spacing-safe-bottom))] md:pl-[max(--spacing(8),var(--spacing-safe-left))]"
>
	<div
		class={cn(
			'@container mx-auto flex w-full min-w-0 flex-1 flex-col',
			widths[width],
			gaps[gap],
			className
		)}
	>
		{@render children()}
	</div>
</svelte:element>
