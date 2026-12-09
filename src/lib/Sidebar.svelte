<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { cn } from './cn.js';
	import SidebarPanel from './SidebarPanel.svelte';
	import TooltipProvider from './TooltipProvider.svelte';
	import type { SidebarGroup } from './types.js';

	interface Props {
		groups: SidebarGroup[];
		/** Shown as the icon rail rather than the full width. */
		collapsed?: boolean;
		/** The phone drawer, below the `md` breakpoint. */
		open?: boolean;
		/**
		 * `localStorage` key that remembers `collapsed`. It is read after mount, so a prerendered
		 * page paints expanded first.
		 */
		storageKey?: string;
		/** Accessible name of the navigation. */
		label?: string;
		/** Above the links: the place for a `SidebarSwitcher`. */
		header?: Snippet;
		/** Below the links: the place for a `SidebarToggle`. */
		footer?: Snippet;
		class?: string;
	}

	let {
		groups,
		collapsed = $bindable(false),
		// Does nothing until the drawer lands.
		// eslint-disable-next-line no-useless-assignment
		open = $bindable(false),
		storageKey,
		label = 'Main',
		header,
		footer,
		class: className
	}: Props = $props();

	let loaded = $state(false);

	onMount(() => {
		if (storageKey) {
			try {
				const stored = localStorage.getItem(storageKey);
				if (stored === 'collapsed') collapsed = true;
				else if (stored === 'expanded') collapsed = false;
			} catch {
				// Storage denied: the sidebar keeps the host's value.
			}
		}
		loaded = true;
	});

	$effect(() => {
		const value = collapsed ? 'collapsed' : 'expanded';
		if (!loaded || !storageKey) return;
		try {
			localStorage.setItem(storageKey, value);
		} catch {
			// Storage denied: the choice lasts until the page is closed.
		}
	});
</script>

<TooltipProvider>
	<aside
		class={cn(
			'hidden shrink-0 flex-col border-r border-line bg-chrome md:flex',
			collapsed ? 'w-14' : 'w-56',
			className
		)}
	>
		<SidebarPanel
			{groups}
			{label}
			{collapsed}
			drawer={false}
			{header}
			{footer}
			ontoggle={() => (collapsed = !collapsed)}
			onclose={() => (open = false)}
		/>
	</aside>
</TooltipProvider>
