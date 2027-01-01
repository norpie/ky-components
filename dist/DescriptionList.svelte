<script lang="ts">
	import { cn } from './cn.js';
	import type { DescriptionItem } from './types.js';

	interface Props {
		items: DescriptionItem[];
		/** Read out for an empty value, which is drawn as a dash. */
		emptyText?: string;
		class?: string;
	}

	let { items, emptyText = 'Empty', class: className }: Props = $props();
</script>

<dl class={cn('grid gap-y-3 text-sm', className)}>
	{#each items as item, index (index)}
		<div class="grid min-w-0 gap-y-0.5 sm:grid-cols-3 sm:gap-x-4">
			<dt class={cn('min-w-0 wrap-anywhere text-ink-muted', item.labelClass)}>{item.label}</dt>
			{#if typeof item.value === 'function'}
				<dd class={cn('min-w-0 wrap-anywhere text-ink sm:col-span-2', item.class)}>
					{@render item.value(item)}
				</dd>
			{:else if item.value}
				<dd
					class={cn(
						'min-w-0 wrap-anywhere whitespace-pre-wrap text-ink tabular-nums sm:col-span-2',
						item.numeric && 'font-mono',
						item.class
					)}
				>
					{item.value}
				</dd>
			{:else}
				<dd class="text-ink-muted sm:col-span-2">
					<span aria-hidden="true">–</span>
					<span class="sr-only top-0 left-0">{emptyText}</span>
				</dd>
			{/if}
		</div>
	{/each}
</dl>
