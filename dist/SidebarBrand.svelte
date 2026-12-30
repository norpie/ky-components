<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { getSidebar } from './sidebar.js';

	interface Props extends Omit<HTMLAnchorAttributes, 'children'> {
		/** Where the application starts. Without one it is not a link. */
		href?: string;
		/** The application's name, set after the mark. The rail leaves it out. */
		name?: string;
		/**
		 * The mark, or without a `name` the whole wordmark. `rail` says there is room for the mark
		 * alone.
		 */
		children: Snippet<[{ rail: boolean }]>;
		class?: string;
	}

	let { href, name, children, class: className, ...rest }: Props = $props();

	const sidebar = getSidebar();
	// The left edge is the one of the links' icons.
	const cell = $derived(
		cn(
			'flex h-full w-full min-w-0 items-center gap-2 text-ink -outline-offset-2',
			sidebar.rail ? 'justify-center' : 'pr-3 pl-5',
			className
		)
	);
</script>

{#snippet content()}
	{@render children({ rail: sidebar.rail })}
	{#if name && !sidebar.rail}
		<span class="min-w-0 truncate text-base font-semibold">{name}</span>
	{/if}
{/snippet}

{#if href}
	<a {...rest} {href} class={cell}>{@render content()}</a>
{:else}
	<div class={cell}>{@render content()}</div>
{/if}
