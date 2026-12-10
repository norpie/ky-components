<script lang="ts">
	import { Checkbox } from 'bits-ui';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook } from './field.js';

	interface Props extends Omit<
		HTMLButtonAttributes,
		'children' | 'type' | 'role' | 'name' | 'value' | 'disabled' | 'class' | 'id' | 'form'
	> {
		id?: string;
		form?: string;
		checked?: boolean;
		/** The text next to the box. Without it, name the box with `aria-label`. */
		label?: string;
		/** Submitted with the form under this name. */
		name?: string;
		/** Submitted when checked. */
		value?: string;
		/** Blocks a form submit while unchecked. Defaults to the `Field`'s `required`. */
		required?: boolean;
		disabled?: boolean;
		/** On the element around the box and the label. */
		class?: string;
	}

	let {
		checked = $bindable(),
		label,
		name,
		value = 'on',
		required,
		disabled = false,
		class: className,
		...rest
	}: Props = $props();

	const field = getField();
	const textId = $props.id();

	let isRequired = $derived(required ?? field?.required ?? false);
	let labelledby = $derived.by(() => {
		if (rest['aria-labelledby'] !== undefined) return rest['aria-labelledby'];
		if (rest['aria-label'] || !field) return undefined;
		return label ? `${field.labelledby} ${textId}` : field.labelledby;
	});
	let box = $state<HTMLElement | null>(null);

	function onreset(event: Event) {
		const form = rest.form ? document.getElementById(rest.form) : box?.closest('form');
		if (event.target === form && !event.defaultPrevented) checked = false;
	}
</script>

<svelte:document {onreset} />

<!-- Inside a `Field` the field is the label already, and labels cannot nest. -->
<svelte:element
	this={field ? 'span' : 'label'}
	class={cn(
		'inline-flex items-center gap-2 text-sm text-ink',
		disabled && 'cursor-not-allowed text-ink-faint',
		className
	)}
>
	<Checkbox.Root
		bind:ref={box}
		bind:checked={() => checked ?? false, (next) => (checked = next)}
		{...rest}
		{...fieldAria(field, rest)}
		aria-labelledby={labelledby}
		{name}
		{value}
		required={isRequired}
		{disabled}
		class={cn(
			'group grid size-4.5 shrink-0 place-items-center rounded-control border border-ink-muted bg-surface-raised',
			'not-disabled:data-[state=checked]:border-purple not-disabled:data-[state=checked]:bg-purple',
			'disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-strong',
			invalidLook
		)}
	>
		{#snippet children({ checked })}
			{#if checked}
				<svg
					viewBox="0 0 12 12"
					class="size-3 stroke-white group-disabled:stroke-ink-faint"
					fill="none"
					stroke-width="1.6"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M2.5 6.25l2.5 2.5 4.5-5" />
				</svg>
			{/if}
		{/snippet}
	</Checkbox.Root>
	{#if label}<span id={textId} class="min-w-0 wrap-anywhere">{label}</span>{/if}
	{#if isRequired && !name}
		<input
			type="checkbox"
			checked={checked ?? false}
			required
			{disabled}
			tabindex="-1"
			aria-hidden="true"
			class="sr-only top-0 left-0"
			onfocus={() => box?.focus()}
		/>
	{/if}
</svelte:element>
