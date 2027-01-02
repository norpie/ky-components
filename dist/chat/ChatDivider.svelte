<script lang="ts">
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		label: string;
		/** What the divider opens to. Without it, it is a plain rule. */
		children?: Snippet;
		open?: boolean;
		class?: string;
	}

	let { label, children, open = $bindable(), class: className, ...rest }: Props = $props();

	const panel = $props.id();
</script>

{#snippet rule()}
	<span aria-hidden="true" class="h-px min-w-4 flex-1 bg-line"></span>
{/snippet}

<div {...rest} class={cn('min-w-0 py-2 text-xs text-ink-muted', className)}>
	{#if children}
		<div class="flex items-center gap-2">
			{@render rule()}
			<button
				type="button"
				aria-expanded={!!open}
				aria-controls={open ? panel : undefined}
				class="flex min-h-[max(--spacing(7),var(--touch-size,0px))] max-w-[80%] min-w-0 items-center gap-1 rounded-control px-2 text-center -outline-offset-2 transition-[color,background-color] duration-fast hover:bg-surface-hover hover:text-ink active:bg-surface-active"
				onclick={() => (open = !open)}
			>
				<span class="min-w-0 wrap-anywhere">{label}</span>
				<CaretRightIcon
					size={12}
					weight="light"
					aria-hidden="true"
					class={cn(
						'shrink-0 transition-transform duration-fast motion-reduce:transition-none',
						open && 'rotate-90'
					)}
				/>
			</button>
			{@render rule()}
		</div>
		{#if open}
			<div
				id={panel}
				class="mt-2 min-w-0 rounded-panel border border-line px-3.5 py-3 text-sm wrap-anywhere text-ink"
			>
				{@render children()}
			</div>
		{/if}
	{:else}
		<div role="separator" aria-label={label} class="flex items-center gap-3">
			{@render rule()}
			<span class="max-w-[80%] min-w-0 text-center wrap-anywhere">{label}</span>
			{@render rule()}
		</div>
	{/if}
</div>
