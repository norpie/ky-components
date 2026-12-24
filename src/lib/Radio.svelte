<script lang="ts">
	import { RadioGroup } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { getField } from './field.js';
	import { getRadioGroup } from './radio.js';

	interface Props extends Omit<
		HTMLButtonAttributes,
		'children' | 'type' | 'role' | 'name' | 'value' | 'disabled' | 'class' | 'id' | 'form'
	> {
		id?: string;
		/** What the group's `value` is while this radio is chosen. */
		value: string;
		/** The text next to the circle. Without it or `children`, name the radio with `aria-label`. */
		label?: string;
		/** Drawn instead of `label`, for more than a line of text. It is part of the clickable label. */
		children?: Snippet;
		disabled?: boolean;
		/** On the element around the circle and the text. */
		class?: string;
	}

	let {
		id: ownId,
		value,
		label,
		children,
		disabled = false,
		class: className,
		...rest
	}: Props = $props();

	const field = getField();
	const group = getRadioGroup();
	const uid = $props.id();
	const textId = `${uid}-text`;

	let id = $derived(ownId ?? `${uid}-radio`);
	let hasText = $derived(Boolean(children || label));
	let labelledby = $derived.by(() => {
		if (rest['aria-labelledby'] !== undefined) return rest['aria-labelledby'];
		if (rest['aria-label'] || !field || !hasText) return undefined;
		return textId;
	});
	let box = $state<HTMLElement | null>(null);

	$effect(() => {
		if (!box || disabled) return;
		return group?.register({ id, value, element: box });
	});

	// In a `Field` no <label> ties the text to the radio.
	function onclick(event: MouseEvent & { currentTarget: HTMLElement }) {
		if (!field) return;
		const control = (event.target as Element).closest(
			'a, button, input, select, textarea, label, summary, [tabindex]'
		);
		if (control && event.currentTarget.contains(control)) return;
		box?.focus();
		box?.click();
	}
</script>

<!-- Inside a `Field` the field is the label already, and labels cannot nest. -->
<svelte:element
	this={field || !hasText ? 'span' : 'label'}
	class={cn(
		'inline-flex items-center gap-2 text-sm text-ink',
		'has-[>:disabled]:cursor-not-allowed has-[>:disabled]:text-ink-faint',
		// A lone circle has no text to give it a baseline, and would make a table row taller.
		!hasText && 'align-middle',
		className
	)}
>
	<RadioGroup.Item
		bind:ref={box}
		{...rest}
		{id}
		value={`=${value}`}
		{disabled}
		aria-labelledby={labelledby}
		onfocus={(event) => {
			rest.onfocus?.(event);
			group?.focused(id);
		}}
		onblur={(event) => {
			rest.onblur?.(event);
			group?.focused(undefined);
		}}
		class={cn(
			'group grid size-4.5 shrink-0 place-items-center rounded-full border border-ink-muted bg-surface-raised',
			'not-disabled:data-[state=checked]:border-purple not-disabled:data-[state=checked]:bg-purple',
			'disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-strong',
			group?.invalid && 'border-red ring-1 ring-red ring-inset'
		)}
	>
		{#snippet child({ props, checked })}
			<button
				{...props}
				data-value={value}
				tabindex={group?.tabStop === undefined
					? (props.tabindex as number)
					: group.tabStop === id
						? 0
						: -1}
			>
				{#if checked}
					<span class="size-1.5 rounded-full bg-white group-disabled:bg-ink-faint"></span>
				{/if}
			</button>
		{/snippet}
	</RadioGroup.Item>
	{#if hasText}
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
		<span id={textId} class="min-w-0 wrap-anywhere" {onclick}>
			{#if children}{@render children()}{:else}{label}{/if}
		</span>
	{/if}
</svelte:element>
