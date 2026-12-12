<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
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
		/** Accessible name of the menu button, shown below the `md` breakpoint. */
		menuLabel?: string;
		skipLabel?: string;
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
		menuLabel = 'Open navigation',
		skipLabel = 'Skip to content',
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
			class="sr-only rounded-control border border-line bg-surface-raised px-3 py-1.5 text-sm text-ink shadow-panel focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
		>
			{skipLabel}
		</a>
		<header class="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-chrome px-4">
			<button
				type="button"
				aria-label={menuLabel}
				aria-expanded={open ?? false}
				onclick={() => (open = true)}
				class="rounded-control text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple md:hidden"
			>
				<svg
					viewBox="0 0 16 16"
					class="size-[1.25em]"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					aria-hidden="true"
				>
					<path d="M2 4h12M2 8h12M2 12h12" />
				</svg>
			</button>
			<div class="min-w-0 flex-1">
				{#if breadcrumb}{@render breadcrumb()}{/if}
			</div>
			{#if account}
				<div class="flex shrink-0 items-center gap-3">{@render account()}</div>
			{/if}
		</header>
		{#if banner}
			<div class="shrink-0">{@render banner()}</div>
		{/if}
		<div class="flex min-h-0 flex-1">
			<Sidebar
				{groups}
				bind:collapsed
				bind:open
				{storageKey}
				{label}
				header={sidebarHeader}
				footer={sidebarFooter}
			/>
			<main
				bind:this={main}
				id="main"
				tabindex="-1"
				class="min-w-0 flex-1 overflow-y-auto outline-none"
			>
				{@render children()}
			</main>
		</div>
	</div>
</TooltipProvider>
