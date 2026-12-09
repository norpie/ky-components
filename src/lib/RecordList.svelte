<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import type { RecordItem } from './types.js';

	interface Props {
		records: RecordItem[];
		/**
		 * Rendered along the bottom of every card, with the record as its argument: a status
		 * badge, a row of actions, a reference. It takes a snippet rather than more fields
		 * because those are components, and a component does not fit in a string.
		 */
		footer?: Snippet<[RecordItem]>;
		class?: string;
	}

	let { records, footer, class: className }: Props = $props();
</script>

<!-- The card form of a table row. A six-column table on a 390px viewport is a horizontal
     scroller whose first column is the only one anybody sees, so below the layout's
     breakpoint the same data is stacked instead. The caller renders one or the other; this
     component has no opinion about the breakpoint, because which one that is belongs to the
     application's layout and not to a list. -->
<ul class={cn('grid gap-2', className)}>
	{#each records as record (record.id)}
		<li class="rounded-panel border border-line bg-surface-raised">
			{#if record.href}
				<!-- The anchor stops short of the footer, which holds this card's own buttons
				     and links, and an anchor may not contain either. -->
				<a class="block rounded-panel p-3 hover:bg-surface-strong" href={record.href}>
					{@render body(record)}
				</a>
			{:else}
				<div class="p-3">{@render body(record)}</div>
			{/if}

			{#if footer}
				<div
					class={cn('flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-3 pt-0 pb-3')}
				>
					{@render footer(record)}
				</div>
			{/if}
		</li>
	{/each}
</ul>

{#snippet body(record: RecordItem)}
	<div class="flex items-baseline justify-between gap-3">
		<strong class="min-w-0 truncate text-base font-medium text-ink">{record.title}</strong>
		{#if record.value}
			<span class="shrink-0 font-mono text-sm text-ink tabular-nums">{record.value}</span>
		{/if}
	</div>
	{#if record.entries.length > 0}
		<dl class="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
			{#each record.entries as entry (entry.label)}
				<div class="flex min-w-0 flex-col">
					<dt class="text-xs text-ink-muted">{entry.label}</dt>
					{#if typeof entry.value === 'string'}
						<dd
							class={cn(
								'm-0 min-w-0 truncate text-sm text-ink tabular-nums',
								entry.numeric && 'font-mono',
								entry.class
							)}
						>
							{entry.value}
						</dd>
					{:else}
						<!-- A component sizes itself, so this keeps the width and drops the
						     truncation the text branch needs. -->
						<dd class={cn('m-0 min-w-0', entry.class)}>{@render entry.value(record)}</dd>
					{/if}
				</div>
			{/each}
		</dl>
	{/if}
{/snippet}
