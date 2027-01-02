<script lang="ts">
	import { Dialog } from 'bits-ui';
	import { onMount, type Snippet } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { cn } from './cn.js';
	import { ignoreToaster } from './dialog.js';
	import { createOverlay } from './overlay.svelte.js';
	import { scrimMotion } from './overlayMotion.js';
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
		/**
		 * A cell above everything else, as tall as `AppShell`'s top bar: the place for a
		 * `SidebarBrand` or a `SidebarSwitcher`, which fill it.
		 */
		corner?: Snippet;
		/** Keeps the cell's place in the sidebar when there is no `corner`. */
		cornerCell?: boolean;
		/** Above the links, under the corner, such as a search field. The rail leaves it out. */
		header?: Snippet;
		/** Below the links: the place for a `SidebarToggle`. */
		footer?: Snippet;
		/** Whether Back closes the drawer. */
		history?: boolean;
		class?: string;
	}

	let {
		groups,
		collapsed = $bindable(),
		open = $bindable(),
		storageKey,
		label = 'Main',
		corner,
		cornerCell = false,
		header,
		footer,
		history: useHistory = true,
		class: className
	}: Props = $props();

	const isCollapsed = $derived(collapsed ?? false);
	const isOpen = $derived(open ?? false);

	let loaded = $state(false);
	let animate = $state(false);
	let drawerScroll = $state(0);

	createOverlay({
		open: () => isOpen,
		close: () => (open = false),
		sheet: () => false,
		history: () => useHistory,
		backs: 'always'
	});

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
		// Two frames, so that the stored width has been painted before a change of width animates.
		let frame = requestAnimationFrame(() => {
			frame = requestAnimationFrame(() => (animate = true));
		});
		return () => cancelAnimationFrame(frame);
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
			'hidden shrink-0 flex-col overflow-hidden border-r border-line pb-safe-bottom pl-safe-left md:flex',
			animate && 'transition-[width] duration-base ease-move motion-reduce:transition-none',
			isCollapsed
				? 'w-[calc(--spacing(14)+var(--spacing-safe-left))]'
				: 'w-[calc(--spacing(56)+var(--spacing-safe-left))]',
			className
		)}
	>
		<SidebarPanel
			{groups}
			{label}
			collapsed={isCollapsed}
			drawer={false}
			{corner}
			{cornerCell}
			{header}
			{footer}
			ontoggle={() => (collapsed = !isCollapsed)}
			onclose={() => (open = false)}
		/>
	</aside>
	<Dialog.Root bind:open={() => isOpen, (next) => (open = next)}>
		<Dialog.Portal>
			<Dialog.Overlay class={cn('fixed inset-0 z-60 bg-scrim', scrimMotion)} />
			<Dialog.Content
				aria-label={label}
				onInteractOutside={ignoreToaster}
				class={cn(
					'fixed inset-y-0 left-0 z-61 flex w-[calc(--spacing(64)+var(--spacing-safe-left))] max-w-[85vw] flex-col border-r border-line bg-canvas shadow-panel',
					'pt-safe-top pb-safe-bottom pl-safe-left',
					'transition-[translate,opacity] duration-base ease-enter data-[state=closed]:duration-fast data-[state=closed]:ease-leave',
					'motion-safe:data-[state=closed]:-translate-x-full motion-safe:starting:-translate-x-full',
					'motion-reduce:transition-opacity motion-reduce:data-[state=closed]:opacity-0 motion-reduce:starting:opacity-0'
				)}
			>
				<SidebarPanel
					{groups}
					{label}
					collapsed={false}
					drawer={true}
					bind:scrollTop={drawerScroll}
					{corner}
					{header}
					{footer}
					ontoggle={() => (collapsed = !isCollapsed)}
					onclose={() => (open = false)}
				/>
			</Dialog.Content>
		</Dialog.Portal>
	</Dialog.Root>
</TooltipProvider>
