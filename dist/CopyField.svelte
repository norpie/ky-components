<script lang="ts">
	import { onDestroy } from 'svelte';
	import { cn } from './cn.js';
	import { getField } from './field.js';
	import IconButton from './IconButton.svelte';
	import Input from './Input.svelte';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';

	/**
	 * A read-only value with a button that copies it. Needs a `TooltipProvider` above it,
	 * as `IconButton` does. Inside a `Field` the label names the input.
	 */
	interface Props {
		value: string;
		/** The input's name when no `Field` label wraps it. */
		'aria-label'?: string;
		/** The button's tooltip and accessible name. */
		copyLabel?: string;
		/** Shown in its place for two seconds after a copy, and announced. */
		copiedLabel?: string;
		/** Shown for two seconds, and announced, when the browser refuses to copy. */
		failedLabel?: string;
		class?: string;
	}

	let {
		value,
		'aria-label': ariaLabel,
		copyLabel = 'Copy',
		copiedLabel = 'Copied',
		failedLabel = 'Copying failed',
		class: className
	}: Props = $props();

	const id = $props.id();
	const field = getField();

	let text = $derived(value ?? '');
	let last = $state.raw<{ text: string; done: boolean }>();
	// Held against the current text, so a value that changes after a copy isn't called copied.
	let outcome = $derived(last?.text === text ? last : undefined);
	let message = $derived(outcome && (outcome.done ? copiedLabel : failedLabel));
	let tooltipOpen = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	onDestroy(() => clearTimeout(timer));

	async function copy() {
		const copying = text;
		let done = false;
		try {
			await navigator.clipboard.writeText(copying);
			done = true;
		} catch {
			// No clipboard API (plain-http pages) or permission refused: fall back to the selection.
			const input = document.getElementById(id) as HTMLInputElement | null;
			if (input) {
				const focused = document.activeElement;
				input.select();
				done = document.execCommand('copy');
				if (focused instanceof HTMLElement && focused !== document.body) focused.focus();
				else input.blur();
			}
		}
		last = { text: copying, done };
		// A touch doesn't open the tooltip, and a failure has no icon of its own to show.
		if (!done) tooltipOpen = true;
		clearTimeout(timer);
		timer = setTimeout(() => {
			last = undefined;
			if (!done) tooltipOpen = false;
		}, 2000);
	}
</script>

<div class={cn('flex min-w-0 items-center gap-1', className)}>
	<Input
		{id}
		readonly
		value={text}
		aria-label={ariaLabel}
		aria-labelledby={ariaLabel ? undefined : field?.labelledby}
		class="min-w-0 flex-1 font-mono"
		onfocus={(event) => event.currentTarget.select()}
	/>
	<IconButton
		label={message ?? copyLabel}
		icon={outcome?.done ? CheckIcon : CopyIcon}
		bind:tooltipOpen
		size="md"
		keepTooltipOnClick
		tooltipSide="right"
		onclick={copy}
	/>
	<span class="sr-only top-0 left-0" role="status">{message ?? ''}</span>
</div>
