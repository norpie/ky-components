<script lang="ts">
	import ListIcon from 'phosphor-svelte/lib/ListIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { iconButtonClass } from './iconButton.js';
	import Sidebar from './Sidebar.svelte';
	import TooltipProvider from './TooltipProvider.svelte';
	import TooltipSideScope from './TooltipSideScope.svelte';
	import type { SidebarGroup } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'> {
		groups: SidebarGroup[];
		/** The sidebar as the icon rail. */
		collapsed?: boolean;
		/** The phone drawer, opened by the top bar's menu button. */
		open?: boolean;
		/** `localStorage` key that remembers `collapsed`. */
		storageKey?: string;
		/** Accessible name of the navigation. */
		label?: string;
		/**
		 * The cell where the sidebar meets the top bar: the place for a `SidebarBrand` or a
		 * `SidebarSwitcher`. It fills the cell, and the drawer shows it too.
		 */
		corner?: Snippet;
		/** Above the sidebar's links, under the corner, such as a search field. The rail leaves it out. */
		sidebarHeader?: Snippet;
		/** Below the sidebar's links: the place for a `SidebarToggle`. */
		sidebarFooter?: Snippet;
		/** At the left of the top bar, after the menu button: the place for a `Breadcrumb`. */
		breadcrumb?: Snippet;
		/**
		 * At the right of the top bar: the place for the user's menu. It ends close to the window's
		 * edge, as suits a button. `--bar-gap` is the space it leaves there, so text or a badge at its
		 * end lines up with a `Page` under
		 * `class="mr-[calc(--spacing(4)-var(--bar-gap))] md:mr-[calc(--spacing(8)-var(--bar-gap))]"`.
		 */
		account?: Snippet;
		/** Under the top bar, over the main area's width, such as a notice. Nothing is drawn without it. */
		banner?: Snippet;
		/**
		 * The page, in the scrolling main area, `#main`. The window doesn't scroll, so a router's own
		 * handling of the scroll position has no effect.
		 */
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
		corner,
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
		class: className,
		...rest
	}: Props = $props();

	let main = $state<HTMLElement>();

	// A plain `#main` link would add a hash to the URL, and a client router may intercept it.
	function skip(event: MouseEvent) {
		event.preventDefault();
		main?.focus();
	}
</script>

<TooltipProvider>
	<div {...rest} class={cn('relative flex h-dvh flex-col bg-canvas', className)}>
		<a
			href="#main"
			onclick={skip}
			class="sr-only top-0 left-0 rounded-control border border-line bg-surface-raised px-3 py-1.5 text-sm text-ink shadow-panel focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-80"
		>
			{skipLabel}
		</a>
		<div class="flex min-h-0 flex-1">
			<Sidebar
				{groups}
				bind:collapsed
				bind:open
				{storageKey}
				{label}
				{history}
				{corner}
				cornerCell
				header={sidebarHeader}
				footer={sidebarFooter}
			/>
			<!-- From `md` the sidebar keeps clear of a notch on the left. -->
			<div class="flex min-w-0 flex-1 flex-col md:[--spacing-safe-left:0px]">
				<!-- What a phone's notch covers is added around the bar's own height and padding. Its
				     height is the corner cell's, so the line under both is one line. `--bar-gap` is the
				     space above and below a control in the bar, and so the space to its right. -->
				<header
					class="flex h-[calc(--spacing(12)+var(--spacing-safe-top))] shrink-0 items-center gap-3 border-b border-line pt-safe-top pr-[calc(var(--bar-gap)+var(--spacing-safe-right))] pl-[calc(--spacing(4)+var(--spacing-safe-left))] [--bar-gap:calc((--spacing(12)-max(--spacing(9),var(--touch-size,0px)))/2)] md:pl-8"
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
					<TooltipSideScope side="bottom">
						<div class="min-w-0 flex-1">
							{#if breadcrumb}{@render breadcrumb()}{/if}
						</div>
						{#if account}
							<div class="flex shrink-0 items-center gap-3">{@render account()}</div>
						{/if}
					</TooltipSideScope>
				</header>
				{#if banner}
					<div class="shrink-0 [--spacing-safe-top:0px]">{@render banner()}</div>
				{/if}
				<main
					bind:this={main}
					id="main"
					tabindex="-1"
					class="relative min-w-0 flex-1 scroll-pb-[calc(var(--bottom-bar-height,0px)+1rem)] overflow-y-auto outline-none [--spacing-safe-top:0px]"
				>
					{@render children()}
				</main>
			</div>
		</div>
		{@render bottom?.()}
	</div>
</TooltipProvider>
