<script lang="ts">
	import { Combobox } from 'bits-ui';
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import { flushSync, untrack, type Snippet } from 'svelte';
	import type { HTMLButtonAttributes, HTMLInputAttributes } from 'svelte/elements';
	import { MediaQuery } from 'svelte/reactivity';
	import { choiceRow, focusSoon, revealRow, rowKeys, rowPress } from './choices.js';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook, invalidWithin, textSizes } from './field.js';
	import { iconButtonClass } from './iconButton.js';
	import { createOverlay } from './overlay.svelte.js';
	import { popupMotion } from './overlayMotion.js';
	import SheetFrame from './SheetFrame.svelte';
	import Spinner from './Spinner.svelte';
	import TooltipSideScope from './TooltipSideScope.svelte';
	import type { ChoiceItem } from './types.js';

	interface Props extends Omit<
		HTMLInputAttributes,
		'value' | 'children' | 'type' | 'role' | 'name' | 'disabled' | 'class' | 'id' | 'form'
	> {
		id?: string;
		items: ChoiceItem[];
		value?: string;
		/** Whether the list is showing. */
		open?: boolean;
		/**
		 * The accessible name, for a combobox that is not inside a `Field`. A `Field` names it
		 * through `aria-labelledby`, so one inside a field leaves this unset.
		 */
		label?: string;
		placeholder?: string;
		/** What the list says when there are no rows to show. */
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
		/** Filter `items` by the typed text. `false` shows `items` as given, for a host-side search. */
		filter?: boolean;
		/**
		 * Called with the typed text on each input, and with the current text (normally `''`) each
		 * time the list opens. Debouncing and dropping stale answers are the caller's. The rows stay,
		 * and can be picked, until `items` changes; empty it here to hide the previous results.
		 */
		onsearch?: (text: string) => void;
		/** Shows `loadingText` in the list. */
		loading?: boolean;
		loadingText?: string;
		/** Shows this message in the list, in red. Not `error`, which belongs to the `Field`. */
		loadError?: string | null;
		/**
		 * The label of the selected item while it is not in `items`, as when `items` holds the
		 * results of the latest search. Changing it replaces the label the component remembers from
		 * `items`, so a renamed record shows its new name.
		 */
		selectedLabel?: string;
		class?: string;
		contentClass?: string;
		/** Draws one row. Without it a row is its label, and its note at the right. */
		row?: Snippet<[ChoiceItem]>;
		/**
		 * On a phone or a touch screen the field is a button that opens a sheet with the search and the
		 * list. Set false to search in the field and keep the list under it.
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
		placeholder = 'Search',
		empty = 'Nothing matches that.',
		disabled = false,
		name,
		required,
		clearable = false,
		clearLabel = 'Clear',
		filter = true,
		onsearch,
		loading = false,
		loadingText = 'Searching…',
		loadError,
		selectedLabel,
		readonly = false,
		autocomplete = 'off',
		oninput: callerOninput,
		onkeydown: callerOnkeydown,
		onclick: callerOnclick,
		onfocus: callerOnfocus,
		onblur: callerOnblur,
		class: className,
		contentClass,
		row,
		sheet = true,
		history: useHistory = true,
		closeLabel,
		...rest
	}: Props = $props();

	const field = getField();
	const listId = $props.id();

	let current = $derived(value ?? '');
	let isOpen = $derived(!readonly && (open ?? false));

	let typed = $state('');
	let box = $state<HTMLElement>();
	let input = $state<HTMLElement | null>(null);
	let button = $state<HTMLElement | null>(null);

	const touch = new MediaQuery('(max-width: 47.99rem), (pointer: coarse)');
	const overlay = createOverlay({
		open: () => isOpen,
		close: () => (open = false),
		sheet: () => sheet,
		history: () => useHistory
	});
	// An open list keeps the form it opened in.
	let asButton = $derived(sheet && (isOpen ? overlay.sheet : touch.current));

	type FocusOn<T extends HTMLElement> = FocusEvent & { currentTarget: EventTarget & T };
	// The focus is in the sheet, which to the caller is still the field.
	let searching = false;

	let wasSheet = false;
	$effect(() => {
		if (isOpen) wasSheet = overlay.sheet;
		else if (wasSheet) {
			wasSheet = false;
			untrack(() => focusSoon(button));
		}
	});
	let viewport = $state<HTMLElement | null>(null);

	// The latest label known for `value`: the host's when `selectedLabel` changes, or the one last
	// seen in `items`. A `selectedLabel` left over from an earlier value doesn't replace a newer pick.
	let remembered = $state<{ value: string; label: string } | null>(null);
	let givenLabel = $derived(selectedLabel);
	$effect.pre(() => {
		const given = givenLabel;
		if (given === undefined) return;
		untrack(() => {
			if (current !== '') remembered = { value: current, label: given };
		});
	});
	$effect.pre(() => {
		const hit = items.find((item) => item.value === current);
		if (hit) remembered = { value: hit.value, label: hit.label };
	});

	let selected = $derived(items.find((item) => item.value === current));
	let selectedText = $derived.by(() => {
		if (selected) return selected.label;
		if (current === '') return '';
		return (remembered?.value === current ? remembered.label : selectedLabel) ?? '';
	});

	// Fully controlled: while the list is open the field shows what was typed, and closing
	// it snaps back to the selection. Leaving bits-ui to manage the text instead would
	// leave an abandoned search in the field after a close that selected nothing.
	let shown = $derived(isOpen ? typed : selectedText);

	let needle = $derived(typed.trim().toLowerCase());
	// Against the value as well as the label, so an item whose value is a code such as
	// `SKU-4417` is reachable by typing either the code or its name.
	let rows = $derived(
		!filter || needle === ''
			? items
			: items.filter(
					(item) =>
						item.label.toLowerCase().includes(needle) || item.value.toLowerCase().includes(needle)
				)
	);

	let keys = $derived(rowKeys(rows));

	let status = $derived(
		loading ? loadingText : loadError ? loadError : rows.length === 0 ? empty : ''
	);

	// bits-ui highlights a row again only when one mounts. When `items` changes under an open
	// list and the highlighted row is gone, remounting the rows makes it pick the first.
	let highlighted = $state<string | null>(null);
	let remount = $state(0);
	$effect(() => {
		if (
			isOpen &&
			highlighted !== null &&
			!rows.some((r) => r.value === highlighted && !r.disabled)
		) {
			highlighted = null;
			toTop();
			remount++;
		}
	});

	$effect(() => {
		if (isOpen) untrack(() => onsearch?.(typed));
	});

	// A field nobody can fill in doesn't hold up the form, as with a native read-only input.
	let isRequired = $derived(!readonly && (required ?? field?.required ?? false));
	let hasHiddenInput = $derived(isRequired || !!name);
	// bits-ui's hidden input reports an empty field at the page's corner, since the search field it hands
	// the focus to isn't there while the sheet is closed.
	let ownInput = $derived(asButton ? hasHiddenInput : isRequired && !name);
	let ariaLabel = $derived(rest['aria-label'] ?? label);
	let labelledby = $derived(rest['aria-labelledby'] ?? (ariaLabel ? undefined : field?.labelledby));
	let clearName = $derived(
		`${clearLabel} ${rest['aria-label'] ?? label ?? field?.label ?? ''}`.trim()
	);

	// A click on the `Field`'s label reaches the input as a click of its own, at the label's position. It
	// moves the focus there and, as with `Select`, opens nothing.
	function fromLabel(event: MouseEvent & { currentTarget: HTMLElement }) {
		if (event.detail === 0) return false;
		const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
		const { clientX: x, clientY: y } = event;
		return x < left || x > right || y < top || y > bottom;
	}

	// bits-ui highlights the first row in view, so a list left scrolled would offer one from its middle.
	function toTop() {
		if (viewport) viewport.scrollTop = 0;
	}

	// Decides which keys bits-ui gets to see.
	function onkeydown(
		event: KeyboardEvent & { currentTarget: HTMLInputElement },
		next: (event: KeyboardEvent) => void
	) {
		callerOnkeydown?.(event);
		if (event.defaultPrevented) return;
		const { key } = event;
		if (!isOpen) {
			// bits-ui opens on these, which empties the field before the browser copies or selects its text.
			// Pasting is left to it, so the pasted text starts a search of its own.
			const shortcut =
				key.length === 1 &&
				(event.ctrlKey || event.metaKey) &&
				!event.getModifierState('AltGraph') &&
				key.toLowerCase() !== 'v';
			if (shortcut) return;
		} else if (key === 'Enter' && !event.isComposing) {
			const row = viewport?.querySelector<HTMLElement>('[data-highlighted]');
			if (!row) {
				event.preventDefault();
				return;
			}
			// bits-ui closes without picking when the row's value is empty.
			if (row.dataset.value === '') value = '';
		}
		next(event);
	}

	function focusField() {
		(asButton ? button : input)?.focus();
	}

	function clear() {
		value = '';
		typed = '';
		focusField();
	}

	// Text from a context menu or a drop arrives without a key. Opening calls `onsearch`.
	function search(event: Event & { currentTarget: HTMLInputElement }) {
		typed = event.currentTarget.value;
		const opening = !isOpen;
		if (opening) open = true;
		flushSync();
		toTop();
		if (!opening) onsearch?.(typed);
		callerOninput?.(event);
	}

	let showClear = $derived(clearable && current !== '' && !disabled && !readonly);
</script>

<svelte:document
	onreset={(event) => {
		if (event.defaultPrevented) return;
		if ((event.target as Node).contains(box ?? null)) value = '';
	}}
/>

{#snippet list()}
	<Combobox.Viewport bind:ref={viewport} class="grid gap-0.5">
		{#each rows as item, i (`${remount}:${keys[i]}`)}
			<Combobox.Item
				value={item.value}
				label={item.label}
				disabled={item.disabled}
				onHighlight={() => {
					if (!item.disabled) highlighted = item.value;
					if (overlay.sheet) revealRow(listId);
				}}
				class={choiceRow}
			>
				{#snippet children({ selected: chosen })}
					<span class="min-w-0 flex-1">
						{#if row}
							{@render row(item)}
						{:else}
							<span class="flex min-w-0 items-center justify-between gap-2">
								<span class="min-w-0 truncate">{item.label}</span>
								{#if item.note}
									<span class="shrink-0 text-xs text-ink-muted tabular-nums">
										{item.note}
									</span>
								{/if}
							</span>
						{/if}
					</span>
					<span class={cn('flex shrink-0', !chosen && 'invisible')}>
						<CheckIcon size="1.15em" weight="light" aria-hidden="true" />
					</span>
				{/snippet}
			</Combobox.Item>
		{/each}
	</Combobox.Viewport>
	{#if status}
		<span
			class={cn('block px-3 py-1.75 text-sm text-ink-muted', !loading && loadError && 'text-red')}
		>
			{#if loading}<span aria-hidden="true" class="mr-2 inline-flex align-middle">
					<Spinner />
				</span>{/if}{status}
		</span>
	{/if}
{/snippet}

<!-- bits-ui puts the chosen label in the input; a sheet's search field holds only what was typed. -->
{#snippet searchField(className: string, attach: ((node: HTMLElement) => void) | undefined)}
	<Combobox.Input
		bind:ref={input}
		{...rest}
		{...asButton ? undefined : { onfocus: callerOnfocus, onblur: callerOnblur }}
		{...fieldAria(field, rest)}
		id={asButton ? undefined : rest.id}
		aria-label={ariaLabel}
		aria-labelledby={labelledby}
		aria-required={isRequired ? true : undefined}
		aria-controls={isOpen ? listId : undefined}
		{readonly}
		{autocomplete}
		{placeholder}
		oninput={search}
		onclick={(event) => {
			callerOnclick?.(event);
			if (!event.defaultPrevented && !readonly && !fromLabel(event)) open = true;
		}}
		class={className}
	>
		{#snippet child({ props })}
			<input
				{...props}
				{@attach attach}
				value={asButton ? typed : (props.value as string)}
				onkeydown={(event) => onkeydown(event, props.onkeydown as (event: KeyboardEvent) => void)}
			/>
		{/snippet}
	</Combobox.Input>
{/snippet}

<!-- A search field and a list, rather than `Select`'s list alone. The difference is worth a
     second component once the list runs to hundreds of rows: typeahead on a closed trigger
     finds a row whose first letters somebody already knows, and this finds one they can only
     describe. -->
<Combobox.Root
	type="single"
	bind:value={() => current, (next) => (value = next)}
	bind:open={
		() => isOpen,
		(next) => {
			if (!readonly) open = next;
		}
	}
	{disabled}
	name={ownInput ? undefined : name}
	required={isRequired}
	allowDeselect={false}
	items={rows}
	inputValue={shown}
	onOpenChange={(next) => {
		if (!next) typed = '';
	}}
>
	<div
		bind:this={box}
		class={cn(
			'group relative inline-flex min-w-0 items-center rounded-control border border-line bg-field',
			textSizes.md,
			'focus-within:border-line-strong has-disabled:cursor-not-allowed has-disabled:bg-surface-strong',
			'has-[[role=combobox]:focus-visible]:outline-2 has-[[role=combobox]:focus-visible]:outline-offset-2 has-[[role=combobox]:focus-visible]:outline-focus',
			readonly && !disabled && 'border-dashed bg-chrome',
			invalidWithin,
			className
		)}
	>
		{#if asButton}
			<button
				bind:this={button}
				{...rest as HTMLButtonAttributes}
				{...fieldAria(field, rest)}
				type="button"
				role="combobox"
				aria-haspopup="listbox"
				aria-expanded={isOpen}
				aria-controls={isOpen ? listId : undefined}
				aria-label={ariaLabel}
				aria-labelledby={labelledby}
				aria-required={isRequired ? true : undefined}
				aria-readonly={readonly ? true : undefined}
				{disabled}
				onfocus={(event) => {
					if (!searching) callerOnfocus?.(event as unknown as FocusOn<HTMLInputElement>);
					searching = false;
				}}
				onblur={(event) => {
					searching = isOpen;
					if (!searching) callerOnblur?.(event as unknown as FocusOn<HTMLInputElement>);
				}}
				onclick={(event) => {
					callerOnclick?.(event as unknown as Parameters<NonNullable<typeof callerOnclick>>[0]);
					if (!event.defaultPrevented && !readonly && !fromLabel(event)) open = true;
				}}
				onkeydown={(event) => {
					if (readonly || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
					event.preventDefault();
					open = true;
				}}
				class={cn(
					'h-full min-w-0 grow truncate bg-transparent pl-2 text-left text-ink outline-none disabled:cursor-not-allowed disabled:text-ink-faint',
					// As wide as an input with its buttons, so that the choice doesn't change the width.
					readonly
						? 'w-[13em] pr-2'
						: showClear
							? 'w-[calc(13em+--spacing(14))] pr-20 touch:w-[calc(13em+2*var(--spacing-touch))]'
							: 'w-[calc(13em+--spacing(7))] pr-8 touch:w-[calc(13em+var(--spacing-touch))]',
					!selectedText && 'text-ink-muted'
				)}
			>
				{selectedText || placeholder}
			</button>
		{:else}
			{@render searchField(
				cn(
					textSizes.md,
					'h-full min-w-0 flex-1 bg-transparent px-2 text-ink outline-none placeholder:text-ink-muted disabled:cursor-not-allowed disabled:text-ink-faint'
				),
				undefined
			)}
		{/if}
		{#if showClear}
			<button
				type="button"
				aria-label={clearName}
				onclick={clear}
				class={cn(
					iconButtonClass({ size: 'sm' }),
					asButton ? 'absolute right-8' : 'mr-0.5 shrink-0'
				)}
			>
				<XIcon size="1rem" weight="light" aria-hidden="true" />
			</button>
		{/if}
		{#if !readonly}
			{#if asButton}
				<CaretDownIcon
					weight="light"
					aria-hidden="true"
					class="pointer-events-none absolute right-2 size-4 text-ink-muted group-has-disabled:text-ink-faint"
				/>
			{:else}
				<Combobox.Trigger
					aria-label="Show the list"
					class="grid h-full w-7 shrink-0 place-items-center text-ink-muted group-has-disabled:text-ink-faint touch:w-touch"
				>
					<CaretDownIcon weight="light" aria-hidden="true" class="size-4" />
				</Combobox.Trigger>
			{/if}
		{/if}
		<span class="sr-only top-0 left-0" role="status">{isOpen ? status : ''}</span>
		{#if ownInput}
			<input
				bind:value={() => current, (next) => (value = next)}
				{name}
				required={isRequired}
				{disabled}
				tabindex="-1"
				aria-hidden="true"
				class="sr-only top-0 left-0"
				onfocus={focusField}
			/>
		{/if}
	</div>

	<Combobox.Portal>
		<TooltipSideScope side="right">
			{#if overlay.sheet}
				<Combobox.ContentStatic preventScroll interactOutsideBehavior="ignore">
					{#snippet child({ props, open: isShown })}
						<SheetFrame
							props={{
								...props,
								...rowPress(),
								// A fixed height, so that the sheet doesn't jump as the rows are filtered.
								style: `${props.style ?? ''}; height: var(--sheet-height)`
							}}
							list={{ id: listId, 'aria-label': ariaLabel, 'aria-labelledby': labelledby }}
							open={isShown}
							onclose={() => (open = false)}
							title={ariaLabel ?? field?.label}
							{closeLabel}
							bodyClass={cn('p-2 pt-0', contentClass)}
							layer="z-70"
						>
							{#snippet head()}
								<div class="shrink-0 p-3 pb-2">
									{@render searchField(
										cn(
											textSizes.md,
											'w-full min-w-0 rounded-control border border-line bg-field px-3 text-ink placeholder:text-ink-muted',
											invalidLook
										),
										// Not at once: a dialog underneath still traps the focus as this is mounted.
										focusSoon
									)}
								</div>
							{/snippet}
							{@render list()}
						</SheetFrame>
					{/snippet}
				</Combobox.ContentStatic>
			{:else}
				<!-- bits-ui anchors to the input by default, which is the field minus the caret, and
			     centres on it. -->
				<Combobox.Content
					aria-label={ariaLabel}
					aria-labelledby={labelledby}
					customAnchor={box}
					align="start"
					sideOffset={5}
					class={cn(
						'z-70 max-h-72 w-[var(--bits-floating-anchor-width)] min-w-48 overflow-hidden rounded-panel border border-line-strong bg-surface-raised p-1 shadow-panel',
						popupMotion,
						contentClass
					)}
				>
					<!-- bits-ui keeps an `id` passed to `Content` to itself. -->
					{#snippet child({ props, wrapperProps })}
						<div {...wrapperProps}>
							<div {...props} id={listId}>
								{@render list()}
							</div>
						</div>
					{/snippet}
				</Combobox.Content>
			{/if}
		</TooltipSideScope>
	</Combobox.Portal>
</Combobox.Root>
