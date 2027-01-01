<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
		/** The article's id, which a message list finds it by. */
		id?: string;
		/** A string keeps its line breaks. */
		question: string | Snippet;
		/** The question's heading level. */
		level?: 2 | 3 | 4 | 5 | 6;
		/** Read before the question, and not drawn. */
		askedLabel?: string;
		/** The answer is still arriving. */
		running?: boolean;
		/** The answer. */
		children: Snippet;
		footer?: Snippet;
		class?: string;
		questionClass?: string;
	}

	let {
		question,
		level = 2,
		askedLabel = 'Question:',
		running = false,
		children,
		footer,
		class: className,
		questionClass,
		...rest
	}: Props = $props();

	const heading = $props.id();
</script>

<article
	{...rest}
	aria-labelledby={heading}
	aria-busy={running || undefined}
	class={cn(
		// A list clips its rows, and would cut the focus ring of a link where a line starts.
		'-mx-(--chat-inset,0px) min-w-0 space-y-4 rounded-panel px-(--chat-inset,0px) transition-[background-color] duration-fast data-found:bg-row-linked',
		className
	)}
>
	<svelte:element
		this={`h${level}`}
		id={heading}
		class={cn(
			'relative rounded-panel border border-line bg-chrome px-4 py-3 text-base font-medium wrap-anywhere',
			questionClass
		)}
	>
		<span class="sr-only top-0 left-0">{`${askedLabel} `}</span>
		{#if typeof question === 'string'}
			<span class="whitespace-pre-wrap">{question}</span>
		{:else}
			{@render question()}
		{/if}
	</svelte:element>
	<div class="min-w-0 text-chat wrap-anywhere">
		{@render children()}
	</div>
	{#if footer}
		<div class="min-w-0 text-xs wrap-anywhere text-ink-muted">{@render footer()}</div>
	{/if}
</article>
