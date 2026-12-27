<script lang="ts">
	import { Checkbox } from 'bits-ui';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import {
		choiceHoverBorder,
		choiceLook,
		fieldAria,
		getField,
		invalidLook,
		loneHitArea
	} from './field.js';

	interface Props extends Omit<
		HTMLButtonAttributes,
		'children' | 'type' | 'role' | 'name' | 'value' | 'disabled' | 'class' | 'id' | 'form'
	> {
		id?: string;
		form?: string;
		checked?: boolean;
		/** The text next to the box. Without it, name the box with `aria-label`. */
		label?: string;
		/** A second line under the label. A press on it toggles the box, and it describes it. */
		description?: string;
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
		description,
		name,
		value = 'on',
		required,
		disabled = false,
		class: className,
		...rest
	}: Props = $props();

	const field = getField();
	const uid = $props.id();
	const textId = `${uid}-text`;
	const descriptionId = `${uid}-description`;

	let isRequired = $derived(required ?? field?.required ?? false);
	let hasText = $derived(Boolean(label || description));
	let labelledby = $derived.by(() => {
		if (rest['aria-labelledby'] !== undefined) return rest['aria-labelledby'];
		if (rest['aria-label']) return undefined;
		// The <label> around the box would put the description in its name.
		if (!field) return label && description ? textId : undefined;
		return label ? `${field.labelledby} ${textId}` : field.labelledby;
	});
	let aria = $derived(fieldAria(field, rest));
	let describedby = $derived(
		[aria['aria-describedby'], description && descriptionId].filter(Boolean).join(' ') || undefined
	);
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
		'group/choice inline-grid content-center items-start gap-x-2 text-sm text-ink',
		'has-[>:disabled]:cursor-not-allowed has-[>:disabled]:text-ink-faint',
		hasText ? 'min-h-[var(--touch-size,auto)] grid-cols-[auto_minmax(0,1fr)]' : 'align-middle',
		className
	)}
>
	<Checkbox.Root
		bind:ref={box}
		bind:checked={() => checked ?? false, (next) => (checked = next)}
		{...rest}
		{...aria}
		aria-labelledby={labelledby}
		aria-describedby={describedby}
		{name}
		{value}
		required={isRequired}
		{disabled}
		class={cn(
			choiceLook,
			choiceHoverBorder,
			'rounded-control',
			hasText ? 'mt-[calc((1lh-var(--spacing)*4.5)/2)]' : loneHitArea,
			invalidLook
		)}
	>
		{#snippet children({ checked })}
			{#if checked}
				<CheckIcon
					weight="bold"
					class="size-3.5 text-on-accent group-disabled:text-ink-faint"
					aria-hidden="true"
				/>
			{/if}
		{/snippet}
	</Checkbox.Root>
	{#if hasText}
		<span class="min-w-0 wrap-anywhere">
			{#if label}<span id={textId} class="block">{label}</span>{/if}
			{#if description}
				<span
					id={descriptionId}
					class="block text-xs text-ink-muted group-has-[>:disabled]/choice:text-ink-faint"
				>
					{description}
				</span>
			{/if}
		</span>
	{/if}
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
