<script lang="ts">
	import { Dialog } from 'bits-ui';
	import { onMount, type Snippet } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { cn } from './cn.js';
	import { ignoreToaster } from './dialog.js';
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
		collapsed = $bindable(),
		open = $bindable(),
		storageKey,
		label = 'Main',
		header,
		footer,
		class: className
	}: Props = $props();

	const isCollapsed = $derived(collapsed ?? false);
	const isOpen = $derived(open ?? false);

	let loaded = $state(false);

	const wide = new MediaQuery('(min-width: 48rem)');

	// Reads only `.current`, so a deliberate open at desktop width stays open until the next change.
	$effect(() => {
		if (wide.current) open = false;
	});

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
		const value = isCollapsed ? 'collapsed' : 'expanded';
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
			isCollapsed ? 'w-14' : 'w-56',
			className
		)}
	>
		<SidebarPanel
			{groups}
			{label}
			collapsed={isCollapsed}
			drawer={false}
			{header}
			{footer}
			ontoggle={() => (collapsed = !isCollapsed)}
			onclose={() => (open = false)}
		/>
	</aside>
	<Dialog.Root bind:open={() => isOpen, (next) => (open = next)}>
		<Dialog.Portal>
			<Dialog.Overlay class="fixed inset-0 z-60 bg-scrim" />
			<Dialog.Content
				aria-label={label}
				onInteractOutside={ignoreToaster}
				class="fixed inset-y-0 left-0 z-61 flex w-64 max-w-[85vw] flex-col border-r border-line bg-chrome shadow-panel"
			>
				<SidebarPanel
					{groups}
					{label}
					collapsed={false}
					drawer={true}
					{header}
					{footer}
					ontoggle={() => (collapsed = !isCollapsed)}
					onclose={() => (open = false)}
				/>
			</Dialog.Content>
		</Dialog.Portal>
	</Dialog.Root>
</TooltipProvider>
