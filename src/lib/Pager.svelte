<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import Button from './Button.svelte';
	import { cn } from './cn.js';

	type Target = string | ((event: MouseEvent) => void) | null;

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'aria-label'> {
		/** Where "First page" goes: a URL for a link, or a callback. Without one it is disabled. */
		first?: Target;
		/** Where "Next page" goes, in the same way. */
		next?: Target;
		/** Disables both, while a page loads. */
		busy?: boolean;
		firstLabel?: string;
		nextLabel?: string;
		/** Accessible name of the navigation. */
		label?: string;
	}

	let {
		first = null,
		next = null,
		busy = false,
		firstLabel = 'First page',
		nextLabel = 'Next page',
		label = 'Pages',
		class: className,
		...rest
	}: Props = $props();

	// A control without a target is the same element as the other one, so that the control just pressed
	// keeps its focus when its target goes away.
	const links = $derived(typeof first === 'string' || typeof next === 'string');
</script>

<!--
	A control that is off stays focusable, so a keyboard user keeps their place while a page loads. The
	tabindex is there for both states: Chrome drops the focus of a link when the attribute is removed.
-->
{#snippet control(target: Target, text: string)}
	{@const off = busy || target === null}
	{#if typeof target === 'string' || (target === null && links)}
		<Button href={target ?? ''} disabled={off} tabindex={0}>
			{text}
		</Button>
	{:else}
		<Button
			aria-disabled={off || undefined}
			onclick={(event) => {
				if (!off) target?.(event);
			}}
		>
			{text}
		</Button>
	{/if}
{/snippet}

<nav {...rest} aria-label={label} class={cn('flex flex-wrap items-center gap-2', className)}>
	{@render control(first, firstLabel)}
	{@render control(next, nextLabel)}
</nav>
