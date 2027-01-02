<script lang="ts">
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import type { Snippet } from 'svelte';
	import { cn } from '../cn.js';

	interface Props {
		open?: boolean;
		/** There is something to open, so the line is a button. */
		expandable: boolean;
		caret?: 'start' | 'end';
		/** What the line holds, beside the caret. */
		line: Snippet;
		/** Under the line, open or not. */
		between?: Snippet;
		/** What opens. */
		children?: Snippet;
		panelClass?: string;
	}

	let {
		open = $bindable(),
		expandable,
		caret = 'end',
		line,
		between,
		children,
		panelClass
	}: Props = $props();

	const panel = $props.id();
	// The ring is drawn inside, since a message list clips its rows.
	const look =
		'relative flex min-h-[max(--spacing(7.25),var(--touch-size,0px))] w-full min-w-0 items-center gap-2 rounded-control px-1.5 text-left text-sm -outline-offset-2';
</script>

{#snippet arrow()}
	<span class="flex size-4 shrink-0 items-center justify-center text-ink-muted">
		{#if expandable}
			<CaretRightIcon
				size={14}
				weight="light"
				aria-hidden="true"
				class={cn(
					'transition-transform duration-fast motion-reduce:transition-none',
					open && 'rotate-90'
				)}
			/>
		{/if}
	</span>
{/snippet}

{#snippet inside()}
	{#if caret === 'start'}{@render arrow()}{/if}
	{@render line()}
	{#if caret === 'end' && expandable}{@render arrow()}{/if}
{/snippet}

{#if expandable}
	<button
		type="button"
		aria-expanded={!!open}
		aria-controls={open ? panel : undefined}
		class={cn(
			look,
			'transition-[background-color] duration-fast hover:bg-surface-hover active:bg-surface-active'
		)}
		onclick={() => (open = !open)}
	>
		{@render inside()}
	</button>
{:else}
	<div class={look}>
		{@render inside()}
	</div>
{/if}

{@render between?.()}

{#if expandable && open}
	<div id={panel} class={cn('min-w-0', panelClass)}>
		{@render children?.()}
	</div>
{/if}
