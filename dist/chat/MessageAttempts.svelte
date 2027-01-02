<script lang="ts">
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import PlusIcon from 'phosphor-svelte/lib/PlusIcon';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import IconButton from '../IconButton.svelte';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onchange'> {
		/** The shown attempt, from 0. */
		index: number;
		count: number;
		onchange: (index: number) => void;
		/** Asks for another attempt, offered by the next button at the last one. */
		onnew?: () => void;
		disabled?: boolean;
		/** A new attempt is being made: the next button spins. */
		busy?: boolean;
		/** Read out while `busy`. */
		busyText?: string;
		previousLabel?: string;
		nextLabel?: string;
		newLabel?: string;
		/** The place in words, which is read when it changes. `n` counts from 1. */
		countLabel?: (n: number, count: number) => string;
		/** The place as it is drawn. */
		countText?: (n: number, count: number) => string;
		class?: string;
	}

	let {
		index,
		count,
		onchange,
		onnew,
		disabled = false,
		busy = false,
		busyText,
		previousLabel = 'Previous attempt',
		nextLabel = 'Next attempt',
		newLabel = 'New attempt',
		countLabel = (n, count) => `Attempt ${n} of ${count}`,
		countText = (n, count) => `${n} / ${count}`,
		class: className,
		...rest
	}: Props = $props();

	const first = $derived(index <= 0);
	const last = $derived(index >= count - 1);
	const adds = $derived(last && !!onnew);
	const noPrevious = $derived(disabled || first);
	const noNext = $derived(disabled || (last && !onnew));

	function next() {
		if (noNext || busy) return;
		if (adds) onnew?.();
		else onchange(index + 1);
	}
</script>

{#if count > 1 || onnew}
	<div {...rest} class={cn('flex items-center gap-0.5', className)}>
		<IconButton
			size="sm"
			icon={CaretLeftIcon}
			label={previousLabel}
			tooltipSide="bottom"
			aria-disabled={noPrevious || undefined}
			onclick={() => {
				if (!noPrevious) onchange(index - 1);
			}}
		/>
		<span
			class="relative min-w-9 text-center text-xs whitespace-nowrap text-ink-muted tabular-nums"
		>
			<span aria-hidden="true">{countText(index + 1, count)}</span>
			<span class="sr-only top-0 left-0" aria-live="polite" aria-atomic="true">
				{countLabel(index + 1, count)}
			</span>
		</span>
		<IconButton
			size="sm"
			icon={adds ? PlusIcon : CaretRightIcon}
			label={adds ? newLabel : nextLabel}
			tooltipSide="bottom"
			aria-disabled={noNext || undefined}
			{busy}
			{busyText}
			onclick={next}
		/>
	</div>
{/if}
