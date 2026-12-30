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
		/** Read out for a missing value, which is drawn as a dash. */
		emptyText?: string;
		class?: string;
	}

	let { records, footer, emptyText = 'Empty', class: className }: Props = $props();

	/** Pairs each item with its name as a key, numbering repeats: two alike would throw. */
	function keyed<T>(items: T[], name: (item: T) => string): { key: string; item: T }[] {
		const seen: Record<string, number> = Object.create(null);
		return items.map((item) => {
			const key = name(item);
			const repeats = seen[key] ?? 0;
			seen[key] = repeats + 1;
			return { key: repeats > 0 ? `${key}\0${repeats}` : key, item };
		});
	}
</script>

<!-- The card form of a table row. A six-column table on a 390px viewport is a horizontal
     scroller whose first column is the only one anybody sees, so below the layout's
     breakpoint the same data is stacked instead. The caller renders one or the other; this
     component has no opinion about the breakpoint, because which one that is belongs to the
     application's layout and not to a list. -->
<ul class={cn('grid gap-2', className)}>
	{#each keyed(records, (record) => record.id) as { key, item: record } (key)}
		<li class="min-w-0 rounded-panel border border-line bg-surface-raised">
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
			<span
				class="max-w-5/6 shrink-0 text-right font-mono text-sm wrap-anywhere text-ink tabular-nums"
			>
				{record.value}
			</span>
		{/if}
	</div>
	{#if record.entries.length > 0}
		<dl class="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
			{#each keyed(record.entries, (entry) => entry.label) as { key, item: entry } (key)}
				<div class="flex min-w-0 flex-col">
					<dt class="text-xs wrap-anywhere text-ink-muted">{entry.label}</dt>
					{#if typeof entry.value === 'function'}
						<!-- A component sizes itself, so this keeps the width and drops the
						     truncation the text branch needs. -->
						<dd class={cn('m-0 min-w-0', entry.class)}>{@render entry.value(record)}</dd>
					{:else if entry.value === null || entry.value === undefined}
						<dd class="m-0 text-sm text-ink-muted">
							<span aria-hidden="true">–</span>
							<span class="sr-only top-0 left-0">{emptyText}</span>
						</dd>
					{:else}
						<dd
							class={cn(
								'm-0 min-w-0 truncate text-sm text-ink tabular-nums',
								entry.numeric && 'font-mono',
								entry.class
							)}
						>
							{entry.value}
						</dd>
					{/if}
				</div>
			{/each}
		</dl>
	{/if}
{/snippet}
