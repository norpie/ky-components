<script lang="ts">
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import Input from './Input.svelte';

	interface Props extends Omit<HTMLInputAttributes, 'type' | 'class' | 'size'> {
		value?: string;
		/** As `Input`'s. */
		size?: 'sm' | 'md' | number;
		/** The field's accessible name, such as "Search orders". */
		label: string;
		/** Lets `/` focus the field from elsewhere on the page, and draws the key on a desktop. */
		shortcut?: boolean;
		/** On the box around the input, so it takes the field's width and margin. */
		class?: string;
	}

	let {
		value = $bindable(''),
		label,
		shortcut = false,
		class: className,
		...rest
	}: Props = $props();

	let input: HTMLInputElement | undefined;

	const editable = $derived(!rest.disabled && !rest.readonly);
	const clearable = $derived(value !== '' && editable);
	const hinted = $derived(shortcut && value === '' && !rest.disabled);

	function attach(node: HTMLInputElement) {
		input = node;
		return () => (input = undefined);
	}

	// Through the input's own event, so that an `oninput` hears it too.
	function clear() {
		if (!input) return;
		input.value = '';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		input.focus();
	}

	function focusOnSlash(event: KeyboardEvent) {
		if (!shortcut || !input || rest.disabled) return;
		// Shift is allowed, as some layouts need it for a slash.
		if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
		if (event.defaultPrevented || event.isComposing) return;
		// Safari has it from 17.4.
		if (input.checkVisibility?.() === false) return;
		const target = event.target as Element;
		if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))
			return;
		// An open `Select` keeps the focus on its trigger.
		if (target.closest('[role="combobox"][aria-expanded="true"]')) return;
		const layer = target.closest('[role="dialog"], [role="alertdialog"], [role="menu"]');
		if (layer && !layer.contains(input)) return;
		event.preventDefault();
		input.focus();
		input.select();
	}
</script>

<svelte:window onkeydown={focusOnSlash} />

<div class={cn('relative min-w-0', className)}>
	<Input
		aria-label={label}
		aria-keyshortcuts={shortcut ? '/' : undefined}
		{...rest}
		type="search"
		bind:value
		class="peer pr-10 pl-9 touch:pr-11 [&::-webkit-search-cancel-button]:appearance-none"
		{@attach attach}
	/>
	<span
		aria-hidden="true"
		class="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-ink-muted"
	>
		<MagnifyingGlassIcon size={18} weight="light" />
	</span>
	{#if clearable}
		<button
			type="button"
			aria-label="Clear"
			class="absolute inset-y-0 right-0 flex w-9 items-center justify-center rounded-control text-ink-muted hover:text-ink touch:w-11"
			onmousedown={(event) => event.preventDefault()}
			onclick={clear}
		>
			<XIcon size={16} weight="light" />
		</button>
	{:else if hinted}
		<kbd
			aria-hidden="true"
			class="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded-control border border-line px-1.5 font-mono text-xs text-ink-muted peer-focus:hidden touch:hidden"
		>
			/
		</kbd>
	{/if}
</div>
