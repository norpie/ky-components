<script lang="ts">
	import { Select } from 'bits-ui';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { rowKeys } from './choices.js';
	import { cn } from './cn.js';
	import { fieldAria, getField, invalidLook, invalidWithin } from './field.js';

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
		<span class={cn('min-w-0 truncate', showClear && 'pr-7.5')}>
			{selected?.label ?? placeholder}
		</span>
		<!-- Drawn here rather than taken as a prop: this package depends on no icon set, and
		     the one caret it needs is not a reason to start. -->
		<svg
			viewBox="0 0 12 12"
			class="size-3 shrink-0 stroke-ink-muted group-disabled:stroke-ink-faint"
			fill="none"
			stroke-width="1.4"
			aria-hidden="true"
		>
			<path d="M3 4.75 6 7.75 9 4.75" />
		</svg>
	</button>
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
				'relative inline-flex h-9 max-w-full min-w-0 items-center rounded-control border border-line bg-surface-raised text-sm text-ink',
				'hover:border-line-strong has-[[role=combobox]:focus-visible]:outline-2 has-[[role=combobox]:focus-visible]:outline-offset-2 has-[[role=combobox]:focus-visible]:outline-purple',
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
					class="absolute top-1/2 right-7.5 grid size-6 -translate-y-1/2 place-items-center rounded-control text-ink-muted hover:text-ink disabled:hidden"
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
				'group inline-flex h-9 max-w-full min-w-0 items-center justify-between gap-2 rounded-control border border-line bg-surface-raised px-2 text-sm text-ink',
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
		<Select.Content
			aria-label={ariaLabel}
			aria-labelledby={labelledby}
			sideOffset={5}
			customAnchor={clearable ? box : null}
			class={cn(
				'z-70 max-h-64 max-w-(--bits-floating-available-width) min-w-[var(--bits-floating-anchor-width)] overflow-hidden rounded-panel border border-line-strong bg-surface-raised p-1 shadow-panel',
				contentClass
			)}
		>
			<!-- bits-ui keeps an `id` passed to `Content` to itself. -->
			{#snippet child({ props, wrapperProps })}
				<div {...wrapperProps}>
					<div {...props} id={listId}>
						<Select.Viewport class="grid gap-0.5">
							{#each items as item, i (keys[i])}
								<Select.Item
									value={item.value}
									label={item.label}
									disabled={item.disabled}
									class="min-w-0 cursor-pointer rounded-control px-2 py-1.75 text-sm wrap-anywhere text-ink-muted data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-highlighted:bg-purple-soft data-highlighted:text-ink data-[state=checked]:text-ink"
								>
									{item.label}
								</Select.Item>
							{:else}
								<span class="px-2 py-1.75 text-sm text-ink-muted">{empty}</span>
							{/each}
						</Select.Viewport>
					</div>
				</div>
			{/snippet}
		</Select.Content>
	</Select.Portal>
</Select.Root>
