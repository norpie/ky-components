<script lang="ts">
	import BrainIcon from 'phosphor-svelte/lib/BrainIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Spinner from '../Spinner.svelte';
	import FoldLine from './FoldLine.svelte';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		running?: boolean;
		/** The line's words, such as how long it took. Unset, one of the two below. */
		label?: string;
		runningLabel?: string;
		doneLabel?: string;
		open?: boolean;
		/** The thoughts. Without them the line doesn't open. */
		children?: Snippet;
		class?: string;
	}

	let {
		running = false,
		label,
		runningLabel = 'Thinking…',
		doneLabel = 'Thoughts',
		open = $bindable(),
		children,
		class: className,
		...rest
	}: Props = $props();
</script>

{#snippet line()}
	<span aria-hidden="true" class="flex size-4 shrink-0 items-center justify-center text-ink-muted">
		{#if running}
			<Spinner class="size-3.5" />
		{:else}
			<BrainIcon size={16} weight="light" />
		{/if}
	</span>
	<span class="min-w-0 truncate text-ink-muted">
		{label ?? (running ? runningLabel : doneLabel)}
	</span>
{/snippet}

<div {...rest} class={cn('-mx-[min(--spacing(1.5),var(--chat-inset,0px))] min-w-0', className)}>
	<FoldLine
		bind:open
		expandable={!!children}
		{line}
		{children}
		panelClass="my-1 ml-3.5 border-l border-line pr-1.5 pl-3.5 text-sm wrap-anywhere text-ink-muted"
	/>
</div>
