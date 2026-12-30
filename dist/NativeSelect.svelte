<script lang="ts">
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLSelectAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook, textLook, textSizes } from './field.js';

	interface Props extends Omit<
		HTMLSelectAttributes,
		'value' | 'size' | 'multiple' | 'class' | 'children'
	> {
		/** The options. For groups, or anything else an `<option>` can't say here, pass `children`. */
		items?: { value: string; label: string; disabled?: boolean }[];
		/** `<option>`s and `<optgroup>`s, in place of `items` or after them. */
		children?: Snippet;
		value?: string;
		/** A first option with the value `''`. A required select can't go back to it. */
		placeholder?: string;
		/** The accessible name, for a select that is not wrapped in a `Field`. */
		label?: string;
		size?: 'sm' | 'md';
		/** On the box around the select. */
		class?: string;
	}

	let {
		items = [],
		children,
		value = $bindable(),
		placeholder,
		label,
		size = 'md',
		class: className,
		...rest
	}: Props = $props();

	const field = getField();

	let isRequired = $derived(rest.required ?? field?.required ?? false);
	let unchosen = $derived(placeholder !== undefined && !value);
</script>

<!-- The native element: a phone shows its own picker for it, which `Select` can't. -->
<span class={cn('relative grid min-w-0 grid-cols-[minmax(0,1fr)]', className)}>
	<select
		bind:value={
			// Unset is the placeholder's `''`: a select set to `undefined` shows a blank.
			() => value ?? (placeholder === undefined ? undefined : ''), (next) => (value = next)
		}
		{...rest}
		{...fieldAria(field, rest)}
		aria-label={rest['aria-label'] ?? label}
		required={isRequired}
		class={cn(
			textLook,
			'peer w-full cursor-pointer appearance-none text-ellipsis',
			size === 'sm' ? [textSizes.sm, 'pr-7 pl-2'] : [textSizes.md, 'pr-8 pl-2.25'],
			unchosen && 'not-disabled:text-ink-muted',
			// The open list is the browser's own, and would take the select's colours.
			'[&_optgroup]:bg-surface-raised [&_optgroup]:text-ink [&_option]:bg-surface-raised [&_option]:text-ink [&_option:disabled]:text-ink-faint',
			invalidLook
		)}
	>
		{#if placeholder !== undefined}
			<!-- `selected` keeps a required select, and a form reset, on the placeholder. -->
			<option value="" disabled={isRequired} selected>{placeholder}</option>
		{/if}
		{#each items as item (item.value)}
			<option value={item.value} disabled={item.disabled}>{item.label}</option>
		{/each}
		{@render children?.()}
	</select>
	<CaretDownIcon
		weight="light"
		aria-hidden="true"
		class={cn(
			'pointer-events-none absolute top-1/2 -translate-y-1/2 text-ink-muted peer-disabled:text-ink-faint',
			size === 'sm' ? 'right-2 size-3.5' : 'right-2.25 size-4'
		)}
	/>
</span>
