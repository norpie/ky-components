<script lang="ts">
	import { Dialog } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { createOverlay } from './overlay.svelte.js';
	import OverlayPortal from './OverlayPortal.svelte';
	import SheetFrame from './SheetFrame.svelte';
	import TooltipSideScope from './TooltipSideScope.svelte';

	interface Props {
		open?: boolean;
		/** Shown at the top, and the sheet's accessible name. A menu for one thing names the thing. */
		title?: string;
		/** A muted line under the title. */
		description?: string;
		/** The accessible name of a sheet without a title. */
		label?: string;
		/** Scrolls when it is taller than the sheet. */
		children: Snippet;
		/** Stays in view under the content. */
		footer?: Snippet;
		/** Whether Back closes the sheet. */
		history?: boolean;
		/**
		 * On opening, focus moves into the sheet and stays there until it closes. Set false only for a
		 * sheet shown open as an illustration: it then neither takes focus nor holds it, does not lock
		 * the page's scroll and leaves Back alone.
		 */
		trapFocus?: boolean;
		/** Of the close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
		/** Of the content, which has padding of its own. Widths and heights have no effect. */
		class?: string;
	}

	let {
		open = $bindable(),
		title,
		description,
		label,
		children,
		footer,
		history: useHistory = true,
		trapFocus = true,
		closeLabel = 'Close',
		class: className
	}: Props = $props();

	const isOpen = $derived(open ?? false);

	const overlay = createOverlay({
		open: () => isOpen,
		close: () => (open = false),
		sheet: () => true,
		history: () => useHistory && trapFocus,
		backs: 'always'
	});
</script>

{#snippet heading()}
	<Dialog.Title>{title}</Dialog.Title>
{/snippet}

{#snippet summary()}
	<Dialog.Description>{description}</Dialog.Description>
{/snippet}

<Dialog.Root bind:open={() => isOpen, (next) => (open = next)}>
	<OverlayPortal {overlay}>
		<TooltipSideScope side="right">
			<Dialog.Content
				{trapFocus}
				preventScroll={trapFocus}
				aria-label={title ? undefined : label}
				onOpenAutoFocus={(event) => {
					if (!trapFocus) event.preventDefault();
				}}
				interactOutsideBehavior="ignore"
			>
				{#snippet child({ props, open: shown })}
					<SheetFrame
						{props}
						open={shown}
						onclose={() => (open = false)}
						title={title ? heading : undefined}
						description={description ? summary : undefined}
						{footer}
						{closeLabel}
						bodyClass={className}
						layer="z-61"
					>
						{@render children()}
					</SheetFrame>
				{/snippet}
			</Dialog.Content>
		</TooltipSideScope>
	</OverlayPortal>
</Dialog.Root>
