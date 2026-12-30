<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { getSidebar } from './sidebar.js';

	interface Props extends Omit<HTMLAnchorAttributes, 'children'> {
		/** Where the application starts. Without one it is not a link. */
		href?: string;
		/** The wordmark. `rail` says there is room for the mark alone. */
		children: Snippet<[{ rail: boolean }]>;
		class?: string;
	}

	let { href, children, class: className, ...rest }: Props = $props();

	const sidebar = getSidebar();
	// The left edge is the one of the links' icons.
	const cell = $derived(
		cn(
			'flex h-full w-full min-w-0 items-center text-ink -outline-offset-2',
			sidebar.rail ? 'justify-center' : 'pr-3 pl-5',
			className
		)
	);
</script>

{#if href}
	<a {...rest} {href} class={cell}>{@render children({ rail: sidebar.rail })}</a>
{:else}
	<div class={cell}>{@render children({ rail: sidebar.rail })}</div>
{/if}
