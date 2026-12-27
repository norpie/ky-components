<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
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
	}
</script>

<DropdownMenu.Root bind:open={() => isOpen, (next) => (open = next)}>
	<DropdownMenu.Trigger
		bind:ref={button}
		aria-label={sidebar.rail ? (current ? `${label}: ${current.label}` : label) : undefined}
		class={cn(
			'flex min-w-0 cursor-pointer items-center gap-2 rounded-control text-left hover:bg-surface-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
			sidebar.rail ? 'mx-auto p-0.5' : 'w-full p-1.5'
		)}
	>
		<span
			aria-hidden={current ? undefined : true}
			class="flex size-8 shrink-0 items-center justify-center rounded-control border border-line bg-surface-raised text-ink"
		>
			{#if current}
				{@const Icon = current.icon}
				<Icon size={18} weight="light" />
			{:else}
				{initial(label)}
			{/if}
		</span>
		{#if !sidebar.rail}
			<span class="grid min-w-0 flex-1">
				<span class="truncate text-sm font-medium text-ink">{current?.label ?? label}</span>
				{#if current?.detail}
					<span class="truncate text-xs text-ink-muted">{current.detail}</span>
				{/if}
			</span>
			<svg
				class="shrink-0 text-ink-muted"
				width="1em"
				height="1em"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="m8 9.5 4-4 4 4M8 14.5l4 4 4-4" />
			</svg>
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
		class={cn(
			'wrap-anywhere',
			sidebar.rail ? 'min-w-48' : 'min-w-(--bits-dropdown-menu-anchor-width)'
		)}
	>
		<DropdownMenu.Group class="grid gap-0.5 in-data-sheet:gap-0">
			<!-- The sheet is headed by the label, and the heading still names the group there. -->
			<DropdownMenu.GroupHeading
				class="px-3 pt-1 pb-0.5 text-2xs tracking-wide text-ink-muted uppercase in-data-sheet:sr-only"
			>
				{label}
			</DropdownMenu.GroupHeading>
			{#each entries as entry (entry.id)}
				{@const Icon = entry.icon}
				{@const isCurrent = entry.id === current?.id}
				<MenuItem onSelect={() => select(entry.id)} current={isCurrent} class="relative">
					<span
						class="flex size-6 shrink-0 items-center justify-center rounded-control border border-line bg-surface-raised text-ink in-data-sheet:size-8"
					>
						<Icon size={14} weight="light" />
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
				<span
					class="flex size-6 shrink-0 items-center justify-center rounded-control border border-line bg-surface-raised text-ink-muted in-data-sheet:size-8"
				>
					<svg
						width="14"
						height="14"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						aria-hidden="true"
					>
						<path d="M12 5v14M5 12h14" />
					</svg>
				</span>
				{add.label}
			</MenuItem>
		{/if}
	</MenuContent>
</DropdownMenu.Root>
