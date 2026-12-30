<script lang="ts">
	import { Switch } from 'bits-ui';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { ignorePress, whileBusy } from './busy.js';
	import { cn } from './cn.js';
	import { choiceHoverBorder, fieldAria, getField, invalidLook, loneHitArea } from './field.js';
	import Spinner from './Spinner.svelte';

	interface Props extends Omit<
		HTMLButtonAttributes,
		'children' | 'type' | 'role' | 'name' | 'value' | 'disabled' | 'class' | 'id' | 'form'
	> {
		id?: string;
		form?: string;
		checked?: boolean;
		/** The text beside the switch. Without it, name the switch with `aria-label`. */
		label?: string;
		/** A second line under the label. A press on it toggles the switch, and it describes it. */
		description?: string;
		/** Submitted with the form under this name. */
		name?: string;
		/** Submitted when on. */
		value?: string;
		/** Blocks a form submit while off. Defaults to the `Field`'s `required`. */
		required?: boolean;
		disabled?: boolean;
		/**
		 * The change is being saved: a spinner shows in the thumb and presses do nothing. The switch
		 * keeps its focus, which `disabled` would drop.
		 */
		busy?: boolean;
		/**
		 * Announced while busy. Pass `busy` from the start, as `false`, so that the region that
		 * announces it is already there.
		 */
		busyText?: string;
		/**
		 * On the element around the switch and the text. `w-full`, `flex-row-reverse` and `justify-between`
		 * puts the switch at the end of a row.
		 */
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
		busy,
		busyText = 'Working…',
		class: className,
		...rest
	}: Props = $props();

	const field = getField();
	const uid = $props.id();
	const textId = `${uid}-text`;
	const descriptionId = `${uid}-description`;

	let isRequired = $derived(required ?? field?.required ?? false);
	// The native attribute would drop the focus that a busy switch keeps.
	let unavailable = $derived(disabled && !busy);
	let hasText = $derived(Boolean(label || description));
	let labelledby = $derived.by(() => {
		if (rest['aria-labelledby'] !== undefined) return rest['aria-labelledby'];
		if (rest['aria-label']) return undefined;
		// The <label> around the switch would put the description in its name.
		if (!field) return label && description ? textId : undefined;
		return label ? `${field.labelledby} ${textId}` : field.labelledby;
	});
	let aria = $derived(fieldAria(field, rest));
	let describedby = $derived(
		[aria['aria-describedby'], description && descriptionId].filter(Boolean).join(' ') || undefined
	);
	let button = $state<HTMLElement | null>(null);

	// Enter and Space toggle from `keydown`, so ignoring the click alone would not be enough.
	function ignoreKeys(event: KeyboardEvent) {
		if (event.key === 'Enter' || event.key === ' ') ignorePress(event);
	}

	const onclickcapture = whileBusy(
		() => busy,
		() => rest.onclickcapture
	);
	const onkeydowncapture = whileBusy(
		() => busy,
		() => rest.onkeydowncapture,
		ignoreKeys
	);

	function onreset(event: Event) {
		const form = rest.form ? document.getElementById(rest.form) : button?.closest('form');
		if (event.target === form && !event.defaultPrevented) checked = false;
	}
</script>

<svelte:document {onreset} />

<!-- Inside a `Field` the field is the label already, and labels cannot nest. -->
<svelte:element
	this={field ? 'span' : 'label'}
	class={cn(
		'group/choice inline-flex flex-wrap content-center items-start gap-x-2.5 text-sm text-ink',
		'has-[>:disabled]:cursor-not-allowed has-[>:disabled]:text-ink-faint',
		hasText ? 'min-h-[var(--touch-size,auto)]' : 'align-middle',
		busy && 'cursor-progress',
		className
	)}
>
	<Switch.Root
		bind:ref={button}
		bind:checked={() => checked ?? false, (next) => (checked = next)}
		{...rest}
		{...aria}
		aria-labelledby={labelledby}
		aria-describedby={describedby}
		aria-disabled={busy ? 'true' : rest['aria-disabled']}
		{onclickcapture}
		{onkeydowncapture}
		required={isRequired}
		disabled={unavailable}
		class={cn(
			'group relative h-5.5 w-9 shrink-0 rounded-full border border-ink-muted bg-field',
			'transition-[background-color,border-color] duration-fast',
			'data-[state=checked]:not-disabled:border-accent data-[state=checked]:not-disabled:bg-accent',
			'disabled:cursor-not-allowed disabled:border-line disabled:bg-disabled',
			// Forced colours flatten every background, a system colour's too, so on and off would
			// look alike.
			'forced-colors:outline-[CanvasText] forced-colors:forced-color-adjust-none',
			'forced-colors:border-[CanvasText]! forced-colors:bg-[Canvas]!',
			'forced-colors:data-[state=checked]:border-[Highlight]! forced-colors:data-[state=checked]:bg-[Highlight]!',
			'forced-colors:disabled:border-[GrayText]!',
			'forced-colors:data-[state=checked]:disabled:bg-[GrayText]!',
			busy
				? 'cursor-progress'
				: [
						choiceHoverBorder,
						'data-[state=unchecked]:not-disabled:group-active/choice:bg-surface-active',
						'data-[state=checked]:not-disabled:group-hover/choice:bg-accent-hover',
						'data-[state=checked]:not-disabled:group-active/choice:bg-accent-active'
					],
			hasText ? 'mt-[calc((1lh-var(--spacing)*5.5)/2)]' : loneHitArea,
			invalidLook
		)}
	>
		<!-- Centred half a track's height in from the start, less the border. -->
		<Switch.Thumb
			class={cn(
				'absolute top-1/2 left-[calc(var(--spacing)*2.75-1px)] grid size-3.75 -translate-1/2 scale-80 place-items-center rounded-full bg-ink-muted',
				'transition-[translate,scale,background-color] duration-base ease-move motion-reduce:transition-[background-color]',
				'data-[state=checked]:translate-x-[calc(var(--spacing)*3.5-50%)] data-[state=checked]:scale-100 data-[state=checked]:group-enabled:bg-on-accent',
				'group-disabled:bg-ink-faint',
				'forced-colors:bg-[CanvasText]! forced-colors:group-disabled:bg-[GrayText]!',
				'forced-colors:data-[state=checked]:bg-[HighlightText]! forced-colors:data-[state=checked]:group-disabled:bg-[Canvas]!'
			)}
		>
			{#if busy}
				<span aria-hidden="true" class="flex">
					<Spinner
						class={cn(
							'size-2.75 border-[1.5px]',
							checked
								? 'border-accent/30 border-t-accent forced-colors:border-[HighlightText] forced-colors:border-t-[Highlight]'
								: 'border-field/40 border-t-field forced-colors:border-[CanvasText] forced-colors:border-t-[Canvas]'
						)}
					/>
				</span>
			{/if}
		</Switch.Thumb>
	</Switch.Root>
	{#if hasText}
		<span class="min-w-0 flex-1 wrap-anywhere">
			{#if label}<span id={textId} class="block">{label}</span>{/if}
			{#if description}
				<span id={descriptionId} class="block text-xs text-ink-muted">
					{description}
				</span>
			{/if}
		</span>
	{/if}
	<!-- Ours rather than bits-ui's, which takes no `form` and is missing without a `name`. -->
	{#if name || isRequired}
		<input
			type="checkbox"
			{name}
			{value}
			form={rest.form}
			checked={checked ?? false}
			required={isRequired}
			disabled={unavailable}
			tabindex="-1"
			aria-hidden="true"
			class="sr-only top-0 left-0"
			onfocus={() => button?.focus()}
		/>
	{/if}
</svelte:element>{#if busy !== undefined}
	<span role="status" class="sr-only top-0 left-0">{busy ? busyText : ''}</span>
{/if}
