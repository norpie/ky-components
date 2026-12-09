<script lang="ts">
	import { onDestroy } from 'svelte';
	import { cn } from './cn.js';
	import IconButton from './IconButton.svelte';
	import Input from './Input.svelte';
	import CheckIcon from './CheckIcon.svelte';
	import CopyIcon from './CopyIcon.svelte';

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
		class?: string;
	}

	let {
		value,
		'aria-label': ariaLabel,
		copyLabel = 'Copy',
		copiedLabel = 'Copied',
		class: className
	}: Props = $props();

	const id = $props.id();
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	onDestroy(() => clearTimeout(timer));

	async function copy() {
		let done = false;
		try {
			await navigator.clipboard.writeText(value);
			done = true;
		} catch {
			// No clipboard API (plain-http pages) or permission refused: fall back to the selection.
			const input = document.getElementById(id) as HTMLInputElement | null;
			if (input) {
				input.select();
				done = document.execCommand('copy');
			}
		}
		if (!done) return;
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 2000);
	}
</script>

<div class={cn('flex min-w-0 items-center gap-1', className)}>
	<Input
		{id}
		readonly
		{value}
		aria-label={ariaLabel}
		class="min-w-0 flex-1 font-mono"
		onfocus={(event) => event.currentTarget.select()}
	/>
	<IconButton
		label={copied ? copiedLabel : copyLabel}
		icon={copied ? CheckIcon : CopyIcon}
		class="size-9 shrink-0"
		keepTooltipOnClick
		onclick={copy}
	/>
	<span class="sr-only" role="status">{copied ? copiedLabel : ''}</span>
</div>
