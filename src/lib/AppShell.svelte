<script lang="ts">
	import ListIcon from 'phosphor-svelte/lib/ListIcon';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { iconButtonClass } from './iconButton.js';
	import Sidebar from './Sidebar.svelte';
	import TooltipProvider from './TooltipProvider.svelte';
	import type { SidebarGroup } from './types.js';

	interface Props {
		groups: SidebarGroup[];
		/** The sidebar as the icon rail. */
		collapsed?: boolean;
		/** The phone drawer, opened by the top bar's menu button. */
		open?: boolean;
		/** `localStorage` key that remembers `collapsed`. */
		storageKey?: string;
		/** Accessible name of the navigation. */
		label?: string;
		/** Above the sidebar's links: the place for a `SidebarSwitcher`. */
		sidebarHeader?: Snippet;
		/** Below the sidebar's links: the place for a `SidebarToggle`. */
		sidebarFooter?: Snippet;
		/** In the top bar, after the menu button: the place for a `Breadcrumb`. */
		breadcrumb?: Snippet;
		/** At the right of the top bar: the place for the user's menu. */
		account?: Snippet;
		/** Full width under the top bar, such as a notice. Nothing is drawn without it. */
		banner?: Snippet;
		/** The page, in the scrolling main area. */
		children: Snippet;
		/** Under the main area, over the whole width: the place for a `BottomNav`. */
		bottom?: Snippet;
		/** Accessible name of the menu button, shown below the `md` breakpoint. */
		menuLabel?: string;
		skipLabel?: string;
		/** Whether Back closes the phone drawer. */
		history?: boolean;
		class?: string;
	}

	let {
		groups,
		collapsed = $bindable(),
		open = $bindable(),
		storageKey,
		label = 'Main',
		sidebarHeader,
		sidebarFooter,
		breadcrumb,
		account,
		banner,
		children,
		bottom,
		menuLabel = 'Open navigation',
		skipLabel = 'Skip to content',
		history = true,
		class: className
	}: Props = $props();

	let main = $state<HTMLElement>();

	// A plain `#main` link would add a hash to the URL, and a client router may intercept it.
	function skip(event: MouseEvent) {
		event.preventDefault();
		main?.focus();
	}
</script>

<TooltipProvider>
	<div class={cn('relative flex h-dvh flex-col bg-canvas', className)}>
		<a
			href="#main"
			onclick={skip}
			class="sr-only top-0 left-0 rounded-control border border-line bg-surface-raised px-3 py-1.5 text-sm text-ink shadow-panel focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-80"
		>
			{skipLabel}
		</a>
		<!-- What a phone's notch covers is added around the bar's own height and padding. -->
		<header
			class="flex h-[calc(--spacing(12)+var(--spacing-safe-top))] shrink-0 items-center gap-3 border-b border-line bg-chrome pt-safe-top pr-[calc(--spacing(4)+var(--spacing-safe-right))] pl-[calc(--spacing(4)+var(--spacing-safe-left))]"
		>
			<button
				type="button"
				aria-label={menuLabel}
				aria-expanded={open ?? false}
				onclick={() => (open = true)}
				class={cn(
					iconButtonClass({ size: 'md' }),
					// The left margin keeps the icon in line with the page's edge. The right one leaves room for the focus ring.
					'-mr-2 -ml-[calc((max(--spacing(9),var(--touch-size,0px))-1.25em)/2)] md:hidden'
				)}
			>
				<ListIcon size="1.25em" weight="light" aria-hidden="true" />
			</button>
			<div class="min-w-0 flex-1">
				{#if breadcrumb}{@render breadcrumb()}{/if}
			</div>
			{#if account}
				<div class="flex shrink-0 items-center gap-3">{@render account()}</div>
			{/if}
		</header>
		{#if banner}
			<div class="shrink-0 [--spacing-safe-top:0px]">{@render banner()}</div>
		{/if}
		<div class="flex min-h-0 flex-1 [--spacing-safe-top:0px]">
			<Sidebar
				{groups}
				bind:collapsed
				bind:open
				{storageKey}
				{label}
				{history}
				header={sidebarHeader}
				footer={sidebarFooter}
			/>
			<main
				bind:this={main}
				id="main"
				tabindex="-1"
				class="relative min-w-0 flex-1 scroll-pb-[calc(var(--bottom-bar-height,0px)+1rem)] overflow-y-auto outline-none"
			>
				{@render children()}
			</main>
		</div>
		{@render bottom?.()}
	</div>
</TooltipProvider>
