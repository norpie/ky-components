<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { MouseEventHandler } from 'svelte/elements';
	import { cn } from '../cn.js';

	interface Props {
		/** The chat's name, on one line and cut off. */
		title: string;
		href: string;
		/** Short facts under the title, such as a date: one muted line, cut off. */
		meta?: string[];
		/** The chat that is open. */
		current?: boolean;
		/** Before the title, such as a picture of who is in the chat. */
		lead?: Snippet;
		/** At the end of the title's line, such as an unread count. */
		badge?: Snippet;
		/**
		 * The row's button or menu, beside its link. Where there is a pointer to hover with, it shows
		 * while the row is hovered, focused or current, or its menu is open.
		 */
		action?: Snippet;
		/** On the link. */
		onclick?: MouseEventHandler<HTMLAnchorElement>;
		/** On the title. `line-clamp-2` gives it two lines. */
		titleClass?: string;
		class?: string;
	}

	let {
		title,
		href,
		meta,
		current = false,
		lead,
		badge,
		action,
		onclick,
		titleClass,
		class: className
	}: Props = $props();
</script>

<li
	class={cn(
		'group/row flex min-w-0 items-center rounded-control',
		current ? 'bg-row-selected' : 'hover:bg-surface-hover',
		className
	)}
>
	<a
		{href}
		aria-current={current ? 'page' : undefined}
		{onclick}
		class="flex min-h-9 min-w-0 flex-1 items-center gap-2.5 self-stretch rounded-control px-2.5 py-1.5 focus-visible:-outline-offset-2 touch:min-h-touch"
	>
		{#if lead}
			<span class="flex shrink-0">{@render lead()}</span>
		{/if}
		<span class="flex min-w-0 flex-1 flex-col">
			<span class="flex min-w-0 items-center gap-2">
				<span class={cn('line-clamp-1 min-w-0 flex-1 text-sm wrap-anywhere text-ink', titleClass)}>
					{title}
				</span>
				{#if badge}
					<span class="flex shrink-0">{@render badge()}</span>
				{/if}
			</span>
			{#if meta && meta.length > 0}
				<span class="truncate text-xs text-ink-muted tabular-nums">
					{#each meta as fact, index (index)}
						<span class="not-first:ml-1.5">{index ? ` ${fact}` : fact}</span>
					{/each}
				</span>
			{/if}
		</span>
	</a>
	{#if action}
		<!-- Transparent and not hidden, so that Tab still reaches it. -->
		<div
			class={cn(
				'flex shrink-0 pr-1',
				!current &&
					'group-focus-within/row:opacity-100 group-hover/row:opacity-100 group-has-[[aria-expanded=true]]/row:opacity-100 [@media(hover:hover)]:opacity-0'
			)}
		>
			{@render action()}
		</div>
	{/if}
</li>
