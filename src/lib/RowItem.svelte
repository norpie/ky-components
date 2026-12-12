<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLLiAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLLiAttributes {
		/** The row's name. It is the only link in the row, and only when `href` is set. */
		title: string;
		/** Makes the title a link. */
		href?: string;
		/** Short facts under the title, such as a date or a count: one muted line that wraps. */
		meta?: string[];
		/** Drawn after the title on its line, such as a `StatusBadge`. */
		badge?: Snippet;
		/** Trailing, vertically centred and never shrunk: a button or a `TextAction`. */
		action?: Snippet;
		/** Extra body under the meta line. */
		children?: Snippet;
	}

	let { title, href, meta, badge, action, children, class: className, ...rest }: Props = $props();
</script>

<li {...rest} class={cn('flex items-center gap-3 py-3', className)}>
	<div class="flex min-w-0 flex-1 flex-col gap-1">
		<div class="flex flex-wrap items-center gap-x-2 gap-y-1">
			{#if href}
				<a
					{href}
					class="min-w-0 rounded-control font-medium wrap-anywhere text-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
				>
					{title}
				</a>
			{:else}
				<span class="min-w-0 font-medium wrap-anywhere text-ink">{title}</span>
			{/if}
			{#if badge}{@render badge()}{/if}
		</div>
		{#if meta && meta.length > 0}
			<div class="flex flex-wrap gap-x-4 gap-y-0.5 text-sm text-ink-muted tabular-nums">
				{#each meta as fact, index (index)}
					<span class="min-w-0 wrap-anywhere">{fact}</span>
				{/each}
			</div>
		{/if}
		{#if children}{@render children()}{/if}
	</div>
	{#if action}
		<div class="shrink-0">{@render action()}</div>
	{/if}
</li>
