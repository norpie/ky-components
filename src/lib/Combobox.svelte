<script lang="ts">
	import { Combobox } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import type { ChoiceItem } from './types.js';

	interface Props {
		items: ChoiceItem[];
		value?: string;
		/** Whether the list is showing. */
		open?: boolean;
		/**
		 * The accessible name. A combobox is an input rather than a labelable button, so
		 * wrapping it in a `Field` does not name it and this is not optional.
		 */
		label: string;
		placeholder?: string;
		/** What the list says when the typed text matches none of the items. */
		empty?: string;
		disabled?: boolean;
		class?: string;
		contentClass?: string;
		/** Draws one row. Without it a row is its label, and its note at the right. */
		row?: Snippet<[ChoiceItem]>;
	}

	let {
		items,
		value = $bindable(''),
		open = $bindable(false),
		label,
		placeholder = 'Search',
		empty = 'Nothing matches that.',
		disabled = false,
		class: className,
		contentClass,
		row
	}: Props = $props();

	let typed = $state('');
	let field = $state<HTMLElement>();

	let selected = $derived(items.find((item) => item.value === value));

	// Fully controlled: while the list is open the field shows what was typed, and closing
	// it snaps back to the selection. Leaving bits-ui to manage the text instead would
	// leave an abandoned search in the field after a close that selected nothing.
	let shown = $derived(open ? typed : (selected?.label ?? ''));

	let needle = $derived(typed.trim().toLowerCase());
	// Against the value as well as the label, so an item whose value is a code such as
	// `SKU-4417` is reachable by typing either the code or its name.
	let matches = $derived(
		needle === ''
			? items
			: items.filter(
					(item) =>
						item.label.toLowerCase().includes(needle) || item.value.toLowerCase().includes(needle)
				)
	);
</script>

<!-- A search field and a list, rather than `Select`'s list alone. The difference is worth a
     second component once the list runs to hundreds of rows: typeahead on a closed trigger
     finds a row whose first letters somebody already knows, and this finds one they can only
     describe. -->
<Combobox.Root
	type="single"
	bind:value
	bind:open
	{disabled}
	items={matches}
	inputValue={shown}
	onOpenChange={(next) => {
		if (!next) typed = '';
	}}
>
	<div
		bind:this={field}
		class={cn(
			'group relative inline-flex h-9 min-w-0 items-center rounded-control border border-line bg-surface-raised',
			'focus-within:border-line-strong has-disabled:cursor-not-allowed has-disabled:bg-surface-strong',
			className
		)}
	>
		<Combobox.Input
			aria-label={label}
			{placeholder}
			oninput={(event) => (typed = event.currentTarget.value)}
			class="h-full min-w-0 flex-1 bg-transparent px-2 text-sm text-ink outline-none placeholder:text-ink-muted disabled:cursor-not-allowed disabled:text-ink-faint"
		/>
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
	</div>

	<Combobox.Portal>
		<!-- bits-ui anchors to the input by default, which is the field minus the caret, and
		     centres on it. -->
		<Combobox.Content
			customAnchor={field}
			align="start"
			sideOffset={5}
			class={cn(
				'z-70 max-h-72 w-[var(--bits-floating-anchor-width)] min-w-48 overflow-hidden rounded-panel border border-line-strong bg-surface-raised p-1 shadow-panel',
				contentClass
			)}
		>
			<Combobox.Viewport class="grid gap-0.5">
				{#each matches as item (item.value)}
					<Combobox.Item
						value={item.value}
						label={item.label}
						disabled={item.disabled}
						class="cursor-pointer rounded-control px-2 py-1.75 text-sm text-ink-muted data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-highlighted:bg-purple-soft data-highlighted:text-ink data-[state=checked]:text-ink"
					>
						{#if row}
							{@render row(item)}
						{:else}
							<span class="flex min-w-0 items-center justify-between gap-2">
								<span class="min-w-0 truncate">{item.label}</span>
								{#if item.note}
									<span class="shrink-0 text-xs text-ink-muted tabular-nums">{item.note}</span>
								{/if}
							</span>
						{/if}
					</Combobox.Item>
				{:else}
					<span class="block px-2 py-1.75 text-sm text-ink-muted">{empty}</span>
				{/each}
			</Combobox.Viewport>
		</Combobox.Content>
	</Combobox.Portal>
</Combobox.Root>
