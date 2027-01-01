<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Spinner from '../Spinner.svelte';
	import FoldLine from './FoldLine.svelte';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		/** The element's id, which a message list finds it by. */
		id?: string;
		/** How many calls the run holds. */
		count: number;
		label?: (count: number) => string;
		/** More about what is in the run, cut off where it doesn't fit. */
		detail?: string;
		/** One of them is still running. */
		running?: boolean;
		/** How many failed. */
		failed?: number;
		failedLabel?: (n: number) => string;
		runningLabel?: string;
		open?: boolean;
		/** The calls, each a `ToolCall`. */
		children: Snippet;
		class?: string;
	}

	let {
		count,
		label = (count) => (count === 1 ? '1 step' : `${count} steps`),
		detail,
		running = false,
		failed = 0,
		failedLabel = (n) => `${n} failed`,
		runningLabel = 'Running',
		open = $bindable(),
		children,
		class: className,
		...rest
	}: Props = $props();
</script>

{#snippet line()}
	<span class="min-w-0 truncate font-medium">{label(count)}</span>
	{#if running}
		<span aria-hidden="true" class="flex shrink-0">
			<Spinner class="size-3.5" />
		</span>
		<span class="sr-only top-0 left-0">{runningLabel}</span>
	{/if}
	<span class="min-w-0 flex-1 truncate text-ink-muted">{detail}</span>
	{#if failed > 0}
		<span class="shrink-0 text-xs text-red">{failedLabel(failed)}</span>
	{/if}
{/snippet}

<div
	{...rest}
	class={cn(
		'-mx-[min(--spacing(1.5),var(--chat-inset,0px))] min-w-0 rounded-control transition-[background-color] duration-fast data-found:bg-row-linked',
		className
	)}
>
	<!-- In a list the line reaches out by its own padding, so that its mark stands under the text. The
	     calls inside stay where they are. The edge is under the caret's middle, and a call's mark comes under the label. -->
	<FoldLine
		bind:open
		expandable
		caret="start"
		{line}
		{children}
		panelClass="ml-3.5 border-l border-line pl-2.5 [--chat-inset:0px]"
	/>
</div>
