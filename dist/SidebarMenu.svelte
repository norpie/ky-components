<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Component, Snippet } from 'svelte';
	import MenuContent from './MenuContent.svelte';
	import { getSidebar } from './sidebar.js';
	import SidebarItem from './SidebarItem.svelte';
	import type { IconProps } from './types.js';

	interface Props {
		/** On the row, and the title of the sheet. The rail shows it in a tooltip. */
		label: string;
		/** Without one, the icon rail shows the label's first letter. */
		icon?: Component<IconProps>;
		/** What the menu holds, as in a `Menu`. */
		children: Snippet;
		open?: boolean;
		/** On a phone and a touch screen the menu is a sheet at the bottom of the window. */
		sheet?: boolean;
		/** Whether Back closes the sheet. */
		history?: boolean;
		/** Of the sheet's close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
		contentClass?: string;
	}

	let {
		label,
		icon,
		children,
		open = $bindable(),
		sheet = true,
		history = true,
		closeLabel,
		contentClass
	}: Props = $props();

	const sidebar = getSidebar();
	const isOpen = $derived(open ?? false);
	let button = $state<HTMLElement | null>(null);
</script>

<DropdownMenu.Root bind:open={() => isOpen, (next) => (open = next)}>
	<DropdownMenu.Trigger bind:ref={button}>
		{#snippet child({ props })}
			<SidebarItem {label} {icon} menu={props} />
		{/snippet}
	</DropdownMenu.Trigger>
	<MenuContent
		open={isOpen}
		onclose={() => (open = false)}
		trigger={button}
		title={label}
		{sheet}
		{history}
		{closeLabel}
		side={sidebar.rail ? 'right' : 'top'}
		align={sidebar.rail ? 'end' : 'start'}
		sideOffset={sidebar.rail ? 8 : 5}
		class={sidebar.rail ? 'min-w-48' : 'min-w-(--bits-dropdown-menu-anchor-width)'}
		{contentClass}
	>
		{@render children()}
	</MenuContent>
</DropdownMenu.Root>
