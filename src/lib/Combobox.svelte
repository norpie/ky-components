<script lang="ts">
	import { Combobox } from 'bits-ui';
	import { flushSync, untrack, type Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { rowKeys } from './choices.js';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidWithin } from './field.js';
	import Spinner from './Spinner.svelte';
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
		class: className,
		contentClass,
		row,
		...rest
	}: Props = $props();

	const field = getField();
	const listId = $props.id();

	let current = $derived(value ?? '');
	let isOpen = $derived(!readonly && (open ?? false));

	let typed = $state('');
	let box = $state<HTMLElement>();
	let input = $state<HTMLElement | null>(null);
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

	function clear() {
		value = '';
		typed = '';
		input?.focus();
	}
</script>

<!-- The hidden input's binding hears a reset by itself, but not every use has one. -->
<svelte:document
	onreset={(event) => {
		if (hasHiddenInput || event.defaultPrevented) return;
		if ((event.target as Node).contains(input)) value = '';
	}}
/>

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
	{name}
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
			'group relative inline-flex h-9 min-w-0 items-center rounded-control border border-line bg-field',
			'focus-within:border-line-strong has-disabled:cursor-not-allowed has-disabled:bg-surface-strong',
			'has-[[role=combobox]:focus-visible]:outline-2 has-[[role=combobox]:focus-visible]:outline-offset-2 has-[[role=combobox]:focus-visible]:outline-focus',
			readonly && !disabled && 'border-dashed bg-chrome',
			invalidWithin,
			className
		)}
	>
		<Combobox.Input
			bind:ref={input}
			{...rest}
			{...fieldAria(field, rest)}
			aria-label={ariaLabel}
			aria-labelledby={labelledby}
			aria-required={isRequired ? true : undefined}
			aria-controls={isOpen ? listId : undefined}
			{readonly}
			{autocomplete}
			{placeholder}
			oninput={(event) => {
				typed = event.currentTarget.value;
				// Text from a context menu or a drop arrives without a key. Opening calls `onsearch`.
				const opening = !isOpen;
				if (opening) open = true;
				flushSync();
				toTop();
				if (!opening) onsearch?.(typed);
				callerOninput?.(event);
			}}
			onclick={(event) => {
				callerOnclick?.(event);
				if (!event.defaultPrevented && !readonly && !fromLabel(event)) open = true;
			}}
			class="h-full min-w-0 flex-1 bg-transparent px-2 text-sm text-ink outline-none placeholder:text-ink-muted disabled:cursor-not-allowed disabled:text-ink-faint"
		>
			{#snippet child({ props })}
				<input
					{...props}
					onkeydown={(event) => onkeydown(event, props.onkeydown as (event: KeyboardEvent) => void)}
				/>
			{/snippet}
		</Combobox.Input>
		{#if clearable && current !== '' && !disabled && !readonly}
			<button
				type="button"
				aria-label={clearName}
				onclick={clear}
				class="mr-0.5 grid size-6 shrink-0 place-items-center rounded-control text-ink-muted hover:text-ink"
			>
				<svg
					viewBox="0 0 12 12"
					class="size-3"
					fill="none"
					stroke="currentColor"
					stroke-width="1.4"
					stroke-linecap="round"
					aria-hidden="true"
				>
					<path d="M3 3l6 6M9 3l-6 6" />
				</svg>
			</button>
		{/if}
		{#if !readonly}
			<Combobox.Trigger
				aria-label="Show the list"
				class="grid h-full w-7 shrink-0 place-items-center text-ink-muted"
			>
				<!-- Drawn here for the same reason `Select` draws its own: this package depends on
				     no icon set, and one caret is not a reason to start. -->
				<svg
					viewBox="0 0 12 12"
					class="size-3 stroke-ink-muted group-has-disabled:stroke-ink-faint"
					fill="none"
					stroke-width="1.4"
					aria-hidden="true"
				>
					<path d="M3 4.75 6 7.75 9 4.75" />
				</svg>
			</Combobox.Trigger>
		{/if}
		<span class="sr-only" role="status">{isOpen ? status : ''}</span>
		{#if isRequired && !name}
			<input
				bind:value={() => current, (next) => (value = next)}
				required
				{disabled}
				tabindex="-1"
				aria-hidden="true"
				class="sr-only top-0 left-0"
				onfocus={() => input?.focus()}
			/>
		{/if}
	</div>

	<Combobox.Portal>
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
				contentClass
			)}
		>
			<!-- bits-ui keeps an `id` passed to `Content` to itself. -->
			{#snippet child({ props, wrapperProps })}
				<div {...wrapperProps}>
					<div {...props} id={listId}>
						<Combobox.Viewport bind:ref={viewport} class="grid gap-0.5">
							{#each rows as item, i (`${remount}:${keys[i]}`)}
								<Combobox.Item
									value={item.value}
									label={item.label}
									disabled={item.disabled}
									onHighlight={() => {
										if (!item.disabled) highlighted = item.value;
									}}
									class="min-w-0 cursor-pointer rounded-control px-2 py-1.75 text-sm text-ink-muted data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-highlighted:bg-accent-soft data-highlighted:text-ink data-[state=checked]:text-ink"
								>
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
								</Combobox.Item>
							{/each}
						</Combobox.Viewport>
						{#if status}
							<span
								class={cn(
									'block px-2 py-1.75 text-sm text-ink-muted',
									!loading && loadError && 'text-red'
								)}
							>
								{#if loading}<span aria-hidden="true" class="mr-2 inline-flex align-middle">
										<Spinner />
									</span>{/if}{status}
							</span>
						{/if}
					</div>
				</div>
			{/snippet}
		</Combobox.Content>
	</Combobox.Portal>
</Combobox.Root>
