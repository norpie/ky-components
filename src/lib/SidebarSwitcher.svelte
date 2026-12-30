<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import CaretUpDownIcon from 'phosphor-svelte/lib/CaretUpDownIcon';
	import PlusIcon from 'phosphor-svelte/lib/PlusIcon';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import MenuContent from './MenuContent.svelte';
	import MenuItem from './MenuItem.svelte';
	import MenuSeparator from './MenuSeparator.svelte';
	import { getSidebar, initial } from './sidebar.js';
	import type { SwitcherEntry } from './types.js';

	interface Props {
		/** The menu's heading, and with the current entry the rail trigger's accessible name. */
		label: string;
		entries: SwitcherEntry[];
		/**
		 * The `id` of the current entry. Without one, the first entry is current. While it matches no
		 * entry, the trigger shows `label`.
		 */
		value?: string;
		onselect?: (id: string) => void;
		/** Drawn before the current entry in place of its icon, such as the application's mark. */
		mark?: Snippet;
		/** A last action under the entries, such as creating a new one. */
		add?: { label: string; onselect: () => void };
		open?: boolean;
		/** On a phone and a touch screen the menu is a sheet at the bottom of the window. */
		sheet?: boolean;
		/** Whether Back closes the sheet. */
		history?: boolean;
		/** Of the sheet's close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
	}

	let {
		label,
		entries,
		value = $bindable(),
		onselect,
		mark,
		add,
		open = $bindable(),
		sheet = true,
		history = true,
		closeLabel
	}: Props = $props();

	const sidebar = getSidebar();
	const isOpen = $derived(open ?? false);
	const current = $derived(
		value == null ? entries[0] : entries.find((entry) => entry.id === value)
	);
	let button = $state<HTMLElement | null>(null);

	function select(id: string) {
		value = id;
		onselect?.(id);
		sidebar.close();
	}
</script>

<DropdownMenu.Root bind:open={() => isOpen, (next) => (open = next)}>
	<DropdownMenu.Trigger
		bind:ref={button}
		aria-label={sidebar.rail ? (current ? `${label}: ${current.label}` : label) : undefined}
		class={cn(
			// It fills the corner cell, so the ring is drawn inside it.
			'flex h-full min-h-[max(--spacing(9),var(--touch-size,0px))] w-full min-w-0 cursor-pointer items-center gap-2.5 text-left -outline-offset-2 hover:bg-surface-hover data-[state=open]:bg-surface-hover',
			sidebar.rail ? 'justify-center' : 'pr-3 pl-5'
		)}
	>
		<span
			aria-hidden={current && !mark ? undefined : true}
			class="flex shrink-0 items-center justify-center text-ink"
		>
			{#if mark}
				{@render mark()}
			{:else if current}
				{@const Icon = current.icon}
				<Icon size="1.15em" weight="light" />
			{:else}
				<span class="text-sm font-medium">{initial(label)}</span>
			{/if}
		</span>
		{#if !sidebar.rail}
			<span class="grid min-w-0 flex-1 leading-tight">
				<span class="truncate text-sm font-medium text-ink">{current?.label ?? label}</span>
				{#if current?.detail}
					<span class="truncate text-xs text-ink-muted">{current.detail}</span>
				{/if}
			</span>
			<CaretUpDownIcon weight="light" aria-hidden="true" class="shrink-0 text-ink-muted" />
		{/if}
	</DropdownMenu.Trigger>
	<MenuContent
		open={isOpen}
		onclose={() => (open = false)}
		trigger={button}
		title={label}
		{sheet}
		{history}
		{closeLabel}
		side={sidebar.rail ? 'right' : 'bottom'}
		align="start"
		sideOffset={sidebar.rail ? 8 : 5}
		alignOffset={sidebar.rail ? 0 : 8}
		class={cn(
			'wrap-anywhere',
			sidebar.rail ? 'min-w-48' : 'min-w-[calc(var(--bits-dropdown-menu-anchor-width)-1rem)]'
		)}
	>
		<DropdownMenu.Group class="grid gap-0.5 in-data-sheet:gap-0">
			<!-- The sheet is headed by the label, and the heading still names the group there. -->
			<DropdownMenu.GroupHeading
				class="top-0 left-0 px-3 pt-1 pb-0.5 text-2xs tracking-wide text-ink-muted uppercase in-data-sheet:sr-only"
			>
				{label}
			</DropdownMenu.GroupHeading>
			{#each entries as entry (entry.id)}
				{@const Icon = entry.icon}
				{@const isCurrent = entry.id === current?.id}
				<MenuItem onSelect={() => select(entry.id)} current={isCurrent} class="relative">
					<span class="flex shrink-0 items-center justify-center">
						<Icon size="1.15em" weight="light" />
					</span>
					<span class="min-w-0">{entry.label}</span>
					{#if entry.shortcut}
						<span class="ml-auto shrink-0 text-xs text-ink-muted [&+*]:ml-0">
							{entry.shortcut}
						</span>
					{/if}
				</MenuItem>
			{/each}
		</DropdownMenu.Group>
		{#if add}
			<MenuSeparator />
			<MenuItem onSelect={add.onselect} class="text-ink-muted">
				<span class="flex shrink-0 items-center justify-center">
					<PlusIcon size="1.15em" weight="light" aria-hidden="true" />
				</span>
				{add.label}
			</MenuItem>
		{/if}
	</MenuContent>
</DropdownMenu.Root>
