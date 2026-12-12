<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import Button from './Button.svelte';
	import { cn } from './cn.js';

	type Target = string | ((event: MouseEvent) => void) | null | undefined;

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'aria-label'> {
		/**
		 * Where "First page" goes: a URL for a link, or a callback. Without one it is disabled. With
		 * `page` and `pages` the control is drawn only when this is passed, even as `null`.
		 */
		first?: Target;
		/**
		 * Where "Previous page" goes, in the same way. Always drawn with `page` and `pages`; without
		 * them, only when passed, even as `null`.
		 */
		previous?: Target;
		/** Where "Next page" goes, in the same way. */
		next?: Target;
		/** Disables every control, while a page loads. */
		busy?: boolean;
		/** The current page, from 1. With `pages`, the Pager shows "Page 3 of 12". */
		page?: number;
		/** How many pages there are. With `page`; a single page draws nothing. */
		pages?: number;
		firstLabel?: string;
		previousLabel?: string;
		nextLabel?: string;
		/** Accessible name of the navigation. */
		label?: string;
	}

	let {
		first,
		previous,
		next = null,
		busy = false,
		page,
		pages,
		firstLabel = 'First page',
		previousLabel = 'Previous page',
		nextLabel = 'Next page',
		label = 'Pages',
		class: className,
		...rest
	}: Props = $props();

	// A control without a target is the same element as the other one, so that the control just pressed
	// keeps its focus when its target goes away. With no target at all, as while a page loads, both stay
	// what they were.
	let wereLinks = false;
	const links = $derived.by(() => {
		const targets = [first, previous, next];
		if (targets.some((target) => typeof target === 'string')) wereLinks = true;
		else if (targets.some((target) => typeof target === 'function')) wereLinks = false;
		return wereLinks;
	});

	const counted = $derived(page !== undefined && pages !== undefined);
</script>

<!--
	A control that is off stays focusable, so a keyboard user keeps their place while a page loads. The
	tabindex is there for both states: Chrome drops the focus of a link when the attribute is removed.
-->
{#snippet control(target: Target, text: string)}
	{@const off = busy || target === null || target === undefined}
	{#if links && typeof target !== 'function'}
		<Button href={target ?? ''} disabled={off} tabindex={0}>
			{text}
		</Button>
	{:else}
		<Button
			aria-disabled={off || undefined}
			onclick={(event) => {
				if (!off && typeof target === 'function') target(event);
			}}
		>
			{text}
		</Button>
	{/if}
{/snippet}

{#if !counted || pages! > 1}
	<nav {...rest} aria-label={label} class={cn('flex flex-wrap items-center gap-2', className)}>
		{#if !counted || first !== undefined}
			{@render control(first, firstLabel)}
		{/if}
		{#if counted || previous !== undefined}
			{@render control(previous, previousLabel)}
		{/if}
		{#if counted}
			<span aria-live="polite" class="text-sm whitespace-nowrap text-ink-muted tabular-nums">
				Page {page} of {pages}
			</span>
		{/if}
		{@render control(next, nextLabel)}
	</nav>
{/if}
