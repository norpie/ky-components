<script lang="ts">
	import { Select } from 'bits-ui';
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import { untrack } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { choiceRow, focusSoon, revealRow, rowKeys, rowPress } from './choices.js';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook, invalidWithin, textSizes } from './field.js';
	import { iconButtonClass } from './iconButton.js';
	import { createOverlay } from './overlay.svelte.js';
	import { popupMotion } from './overlayMotion.js';
	import SheetFrame from './SheetFrame.svelte';

	interface Props extends Omit<
		HTMLButtonAttributes,
		'value' | 'children' | 'type' | 'role' | 'name' | 'disabled' | 'class' | 'id' | 'form'
	> {
		id?: string;
		items: { value: string; label: string; disabled?: boolean }[];
		value?: string;
		/** Whether the list is showing. */
		open?: boolean;
		/**
		 * The accessible name, for a select that is not wrapped in a `Field`. A `Field` names the
		 * select through `aria-labelledby`, so a select inside one leaves this unset.
		 */
		label?: string;
		placeholder?: string;
		/** What the list says when `items` is empty. */
		empty?: string;
		disabled?: boolean;
		/** Submitted with the form under this name. */
		name?: string;
		/** Blocks a form submit while empty. Defaults to the `Field`'s `required`. */
		required?: boolean;
		/** Shows a button that sets the value back to `''` while something is selected. */
		clearable?: boolean;
		/** Names the clear button, followed by the label: "Clear Item". */
		clearLabel?: string;
		/** On the trigger, or on the box around the trigger and clear button when `clearable`. */
		class?: string;
		contentClass?: string;
		/**
		 * Opens the list as a sheet from the bottom edge on a phone or a touch screen. Set false to keep
		 * it under the field.
		 */
		sheet?: boolean;
		/** Whether Back closes the sheet. */
		history?: boolean;
		/** Of the sheet's close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
	}

	let {
		items,
		value = $bindable(),
		open = $bindable(),
		label,
		placeholder = 'Select',
		empty = 'Nothing to choose from.',
		disabled = false,
		name,
		required,
		clearable = false,
		clearLabel = 'Clear',
		onkeydown: callerOnkeydown,
		class: className,
		contentClass,
		sheet = true,
		history: useHistory = true,
		closeLabel,
		...rest
	}: Props = $props();

	const field = getField();
	const listId = $props.id();

	let current = $derived(value ?? '');
	let isOpen = $derived(open ?? false);
	let selected = $derived(items.find((item) => item.value === current));
	let keys = $derived(rowKeys(items));
	let isRequired = $derived(required ?? field?.required ?? false);
	let hasHiddenInput = $derived(isRequired || !!name);
	let ariaLabel = $derived(rest['aria-label'] ?? label);
	let labelledby = $derived(rest['aria-labelledby'] ?? (ariaLabel ? undefined : field?.labelledby));
	let clearName = $derived(
		`${clearLabel} ${rest['aria-label'] ?? label ?? field?.label ?? ''}`.trim()
	);

	let showClear = $derived(clearable && current !== '' && !disabled);

	let trigger = $state<HTMLElement | null>(null);
	let box = $state<HTMLElement | null>(null);

	const overlay = createOverlay({
		open: () => isOpen,
		close: () => (open = false),
		sheet: () => sheet,
		history: () => useHistory
	});
	let sheetTitle = $derived(ariaLabel ?? field?.label);

	let wasSheet = false;
	$effect(() => {
		const isSheet = isOpen && overlay.sheet;
		// The trigger hears the list's keys, so it needs the focus while the sheet is open too.
		if (isSheet || (wasSheet && !isOpen)) untrack(() => focusSoon(trigger));
		wasSheet = isSheet;
	});

	// Decides which keys bits-ui gets to see. While closed it adds the name of any key it doesn't open on
	// to its search text, so Tab would pick "Tablet".
	function onkeydown(
		event: KeyboardEvent & { currentTarget: HTMLButtonElement },
		next: (event: KeyboardEvent) => void
	) {
		callerOnkeydown?.(event);
		if (event.defaultPrevented) return;
		const { key } = event;
		const typing =
			key.length === 1 &&
			(event.getModifierState('AltGraph') || !(event.ctrlKey || event.altKey || event.metaKey));
		if (isOpen || typing || ['Enter', 'ArrowDown', 'ArrowUp'].includes(key)) next(event);
	}

	function clear() {
		value = '';
		trigger?.focus();
	}
</script>

<!-- The hidden input's binding hears a reset by itself, but not every use has one. -->
<svelte:document
	onreset={(event) => {
		if (hasHiddenInput || event.defaultPrevented) return;
		if ((event.target as Node).contains(trigger)) value = '';
	}}
/>

{#snippet button(props: Record<string, unknown>)}
	<button
		{...props}
		onkeydown={(event) => onkeydown(event, props.onkeydown as (event: KeyboardEvent) => void)}
	>
		<span class={cn('min-w-0 truncate', showClear && 'pr-7.5 touch:pr-12')}>
			{selected?.label ?? placeholder}
		</span>
		<CaretDownIcon
			weight="light"
			aria-hidden="true"
			class="size-4 shrink-0 text-ink-muted group-disabled:text-ink-faint"
		/>
	</button>
{/snippet}

{#snippet rows()}
	<Select.Viewport class="grid gap-0.5">
		{#each items as item, i (keys[i])}
			<Select.Item
				value={item.value}
				label={item.label}
				disabled={item.disabled}
				onHighlight={() => overlay.sheet && revealRow(listId)}
				class={cn(choiceRow)}
			>
				{#snippet children({ selected: chosen })}
					<span class="min-w-0">{item.label}</span>
					<!-- The space is held while unchosen, so that choosing doesn't change the list's width. -->
					<span class={cn('ml-auto flex shrink-0 pl-2', !chosen && 'invisible')}>
						<CheckIcon size="1.15em" weight="light" aria-hidden="true" />
					</span>
				{/snippet}
			</Select.Item>
		{:else}
			<span class="px-3 py-1.75 text-sm text-ink-muted">{empty}</span>
		{/each}
	</Select.Viewport>
{/snippet}

<!-- bits-ui rather than a native `<select>`. The user agent draws its own arrow and its own
     option list, so on the activity screen the two primary controls were the only chrome on
     the page the design did not decide. `items` is passed to the root as well as rendered,
     which is what gives the closed trigger the same typeahead a native select has. -->
<Select.Root
	type="single"
	bind:value={() => current, (next) => (value = next)}
	bind:open={() => isOpen, (next) => (open = next)}
	{items}
	{disabled}
	{name}
	required={isRequired}
>
	{#if clearable}
		<span
			bind:this={box}
			class={cn(
				'relative inline-flex max-w-full min-w-0 items-center rounded-control border border-line bg-field text-ink',
				textSizes.md,
				'hover:border-line-strong has-[[role=combobox]:focus-visible]:outline-2 has-[[role=combobox]:focus-visible]:outline-offset-2 has-[[role=combobox]:focus-visible]:outline-focus',
				'has-disabled:cursor-not-allowed has-disabled:bg-surface-strong has-disabled:text-ink-faint',
				invalidWithin,
				className
			)}
		>
			<Select.Trigger
				bind:ref={trigger}
				{...rest}
				{...fieldAria(field, rest)}
				aria-label={ariaLabel}
				aria-labelledby={labelledby}
				aria-required={isRequired ? true : undefined}
				aria-controls={isOpen ? listId : undefined}
				role="combobox"
				class="group inline-flex h-full min-w-0 flex-1 items-center justify-between gap-2 bg-transparent px-2 outline-none disabled:cursor-not-allowed"
			>
				{#snippet child({ props })}{@render button(props)}{/snippet}
			</Select.Trigger>
			{#if showClear}
				<button
					type="button"
					aria-label={clearName}
					onclick={clear}
					class={cn(
						iconButtonClass({ size: 'sm' }),
						'absolute top-1/2 right-7.5 -translate-y-1/2 disabled:hidden'
					)}
				>
					<XIcon size="1rem" weight="light" aria-hidden="true" />
				</button>
			{/if}
		</span>
	{:else}
		<Select.Trigger
			bind:ref={trigger}
			{...rest}
			{...fieldAria(field, rest)}
			aria-label={ariaLabel}
			aria-labelledby={labelledby}
			aria-required={isRequired ? true : undefined}
			aria-controls={isOpen ? listId : undefined}
			role="combobox"
			class={cn(
				'group inline-flex max-w-full min-w-0 items-center justify-between gap-2 rounded-control border border-line bg-field px-2 text-ink',
				textSizes.md,
				'hover:border-line-strong disabled:cursor-not-allowed disabled:bg-surface-strong disabled:text-ink-faint',
				invalidLook,
				className
			)}
		>
			{#snippet child({ props })}{@render button(props)}{/snippet}
		</Select.Trigger>
	{/if}
	{#if isRequired && !name}
		<input
			bind:value={() => current, (next) => (value = next)}
			required
			{disabled}
			tabindex="-1"
			aria-hidden="true"
			class="sr-only top-0 left-0"
			onfocus={() => trigger?.focus()}
		/>
	{/if}
	<Select.Portal>
		{#if overlay.sheet}
			<Select.ContentStatic preventScroll interactOutsideBehavior="ignore">
				{#snippet child({ props, open: shown })}
					<SheetFrame
						props={{ ...props, ...rowPress() }}
						list={{ id: listId, 'aria-label': ariaLabel, 'aria-labelledby': labelledby }}
						open={shown}
						onclose={() => (open = false)}
						title={sheetTitle}
						{closeLabel}
						bodyClass={cn('p-2', contentClass)}
						layer="z-70"
					>
						{@render rows()}
					</SheetFrame>
				{/snippet}
			</Select.ContentStatic>
		{:else}
			<Select.Content
				aria-label={ariaLabel}
				aria-labelledby={labelledby}
				sideOffset={5}
				customAnchor={clearable ? box : null}
				class={cn(
					'z-70 max-h-64 max-w-(--bits-floating-available-width) min-w-[var(--bits-floating-anchor-width)] overflow-hidden rounded-panel border border-line-strong bg-surface-raised p-1 shadow-panel',
					popupMotion,
					contentClass
				)}
			>
				<!-- bits-ui keeps an `id` passed to `Content` to itself. -->
				{#snippet child({ props, wrapperProps })}
					<div {...wrapperProps}>
						<div {...props} id={listId}>
							{@render rows()}
						</div>
					</div>
				{/snippet}
			</Select.Content>
		{/if}
	</Select.Portal>
</Select.Root>
