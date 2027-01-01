<script lang="ts">
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import XCircleIcon from 'phosphor-svelte/lib/XCircleIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Spinner from '../Spinner.svelte';
	import FoldLine from './FoldLine.svelte';
	import type { ToolState } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		/** The element's id, which a message list finds it by. */
		id?: string;
		state?: ToolState;
		/** What was done. It and the target are read as one sentence. */
		name: string | Snippet;
		/**
		 * What it was done to. A string is set in monospace. On a line that opens, a snippet must hold
		 * no link or button, since the whole line is a button.
		 */
		target?: string | Snippet;
		/** Small facts at the end of the line, such as how long it took. */
		facts?: Snippet;
		/** What opens under the line. Without it the line doesn't open. */
		children?: Snippet;
		/** Under the line, open or not, such as pictures that came back. */
		media?: Snippet;
		open?: boolean;
		runningLabel?: string;
		failedLabel?: string;
		doneLabel?: string;
		class?: string;
		targetClass?: string;
	}

	let {
		state: status = 'done',
		name,
		target,
		facts,
		children,
		media,
		open = $bindable(),
		runningLabel = 'Running',
		failedLabel = 'Failed',
		doneLabel = 'Done',
		class: className,
		targetClass,
		...rest
	}: Props = $props();

	const word = $derived(
		status === 'running' ? runningLabel : status === 'failed' ? failedLabel : doneLabel
	);
</script>

{#snippet line()}
	<span aria-hidden="true" class="flex size-4 shrink-0 items-center justify-center">
		{#if status === 'running'}
			<Spinner class="size-3.5" />
		{:else if status === 'failed'}
			<XCircleIcon size={16} weight="light" class="text-red" />
		{:else}
			<CheckIcon size={16} weight="light" class="text-ink-muted" />
		{/if}
	</span>
	<span class={cn('min-w-0 truncate font-medium', target ? 'max-w-[45%] shrink-0' : 'flex-1')}>
		{#if typeof name === 'string'}{name}{:else}{@render name()}{/if}
	</span>
	{#if target}
		<span
			title={typeof target === 'string' ? target : undefined}
			class={cn(
				'min-w-0 flex-1 truncate text-ink-muted [&_a]:-outline-offset-2',
				typeof target === 'string' && 'font-mono text-xs',
				targetClass
			)}
		>
			{#if typeof target === 'string'}{target}{:else}{@render target()}{/if}
		</span>
	{/if}
	{#if facts}
		<span class="shrink-0 text-xs text-ink-muted">{@render facts()}</span>
	{/if}
	<span class={status === 'failed' ? 'shrink-0 text-xs text-red' : 'sr-only top-0 left-0'}>
		{word}
	</span>
{/snippet}

{#snippet pictures()}
	<div class="min-w-0 py-1 pr-1.5 pl-7.5">{@render media?.()}</div>
{/snippet}

<div
	{...rest}
	class={cn(
		'-mx-[min(--spacing(1.5),var(--chat-inset,0px))] min-w-0 rounded-control transition-[background-color] duration-fast data-found:bg-row-linked',
		className
	)}
>
	<FoldLine
		bind:open
		expandable={!!children}
		{line}
		between={media ? pictures : undefined}
		{children}
		panelClass="flex flex-col gap-3 pt-1 pr-1.5 pb-2 pl-7.5"
	/>
</div>
