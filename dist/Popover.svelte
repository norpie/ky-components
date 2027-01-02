<script lang="ts">
	import { Popover } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { ignoreToaster } from './dialog.js';
	import { createOverlay } from './overlay.svelte.js';
	import OverlayPortal from './OverlayPortal.svelte';
	import { popupMotion } from './overlayMotion.js';
	import SheetFrame from './SheetFrame.svelte';
	import TooltipSideScope from './TooltipSideScope.svelte';

	interface Props {
		/** The content's accessible name. */
		label: string;
		children: Snippet;
		/** Draws the element that opens it: spread the props it is given on a `Button` or an `IconButton`. */
		trigger?: Snippet<[Record<string, unknown>]>;
		/**
		 * Opens at this element, for a popover without a `trigger`. The host opens it, and the focus
		 * returns here.
		 */
		anchor?: HTMLElement | null;
		open?: boolean;
		/** Which edge of the trigger the popover lines up with. */
		align?: 'start' | 'center' | 'end';
		/** Ignore clicks outside, for a dialog opened from inside the content. */
		keepOpen?: boolean;
		/**
		 * Room kept between the content and the window's edges, in pixels, such as for a fixed top
		 * bar.
		 */
		collisionPadding?: number | Partial<Record<'top' | 'right' | 'bottom' | 'left', number>>;
		/**
		 * Set false only for a popover shown open as an illustration: it then neither takes focus nor
		 * holds it.
		 */
		trapFocus?: boolean;
		/**
		 * Opens as a sheet from the bottom edge on a phone or a touch screen, titled with `label`. Set
		 * false to keep it beside its trigger.
		 */
		sheet?: boolean;
		/** Whether Back closes the sheet. */
		history?: boolean;
		/** Of the sheet's close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
		/** Of the content. */
		class?: string;
	}

	let {
		label,
		children,
		trigger,
		anchor,
		open = $bindable(),
		align = 'end',
		keepOpen = false,
		collisionPadding = 8,
		trapFocus = true,
		class: className,
		sheet = true,
		history: useHistory = true,
		closeLabel
	}: Props = $props();

	let isOpen = $derived(open ?? false);
	let triggerNode = $state<HTMLElement | null>(null);

	// A popover opened from a dialog has to be on the dialog's content layer, or it opens behind it.
	// The others stay below that, so that a Modal opened later from their content covers them.
	const inDialog = $derived(isOpen && Boolean((anchor ?? triggerNode)?.closest('[role="dialog"]')));

	const overlay = createOverlay({
		open: () => isOpen,
		close: () => (open = false),
		sheet: () => sheet && trapFocus,
		history: () => useHistory && trapFocus
	});

	let content = $state<HTMLElement | null>(null);
	let pressed = false;
	let leftBy: HTMLElement | null = null;
	let closing = false;

	function pointerDown(event: PointerEvent) {
		const target = event.target as Element;
		pressed =
			event.button === 0 &&
			trapFocus &&
			!keepOpen &&
			!content?.contains(target) &&
			!target.closest('[data-toaster]');
		const focused = document.activeElement as HTMLElement | null;
		leftBy = content?.contains(focused) ? focused : null;
		closing = false;
	}

	// Not a page's `<main>` or a dialog, which take the focus when the text in them is pressed.
	const keepsFocus = (element: Element) =>
		(element as HTMLElement).tabIndex >= 0 ||
		element.matches('a[href], button, input, select, textarea, summary, [contenteditable]');

	// bits-ui closes a moment after a press outside. Until then it takes the focus back from a field that
	// was pressed, before the browser has put the caret in it. It can't while the content is inert, which
	// it is only for this event: on the window, this comes before bits-ui's own listener.
	function focusMoves(event: FocusEvent) {
		const node = content;
		const target = event.target;
		if (!pressed || !node || !(target instanceof Element)) return;
		if (node.contains(target) || !keepsFocus(target)) return;
		node.inert = true;
		setTimeout(() => (node.inert = false));
	}

	function returnFocus(event: Event) {
		const focused = document.activeElement;
		if (closing && focused && !content?.contains(focused) && keepsFocus(focused)) {
			return event.preventDefault();
		}
		// A sheet's trigger never had the focus after a touch.
		const node = anchor ?? (overlay.sheet ? triggerNode : null);
		if (!node) return;
		event.preventDefault();
		node.focus({ preventScroll: true });
	}

	function openAutoFocus(event: Event) {
		if (!trapFocus) event.preventDefault();
	}

	function interactOutside(event: Event) {
		ignoreToaster(event as PointerEvent);
		if (keepOpen) event.preventDefault();
		closing = !event.defaultPrevented;
		// The host can refuse to close, and then the focus stays in here.
		queueMicrotask(() => {
			if (!closing || !isOpen) return;
			const held = pressed;
			pressed = closing = false;
			if (!held || !leftBy || !content || document.activeElement === document.body) return;
			content.inert = false;
			leftBy.focus({ preventScroll: true });
		});
	}
</script>

<svelte:window
	onpointerdowncapture={pointerDown}
	onkeydowncapture={() => (pressed = false)}
	onfocusincapture={focusMoves}
/>

<Popover.Root bind:open={() => isOpen, (next) => (open = next)}>
	{#if trigger}
		<Popover.Trigger bind:ref={triggerNode}>
			{#snippet child({ props })}
				{@render trigger(props)}
			{/snippet}
		</Popover.Trigger>
	{/if}
	<OverlayPortal {overlay}>
		<!-- What opens from `AppShell`'s top bar is not in the bar. -->
		<TooltipSideScope side="right">
			{#if overlay.sheet}
				<Popover.ContentStatic
					{trapFocus}
					preventScroll={trapFocus}
					onOpenAutoFocus={openAutoFocus}
					onCloseAutoFocus={returnFocus}
					interactOutsideBehavior="ignore"
				>
					{#snippet child({ props, open: shown })}
						<SheetFrame
							props={{ ...props, role: 'dialog', 'aria-label': label }}
							open={shown}
							onclose={() => (open = false)}
							title={label}
							dismissible={!keepOpen}
							{closeLabel}
							bodyClass={cn('p-1', className)}
							layer={inDialog ? 'z-61' : 'z-60'}
						>
							{@render children()}
						</SheetFrame>
					{/snippet}
				</Popover.ContentStatic>
			{:else}
				<Popover.Content
					bind:ref={content}
					{align}
					sideOffset={5}
					{collisionPadding}
					customAnchor={anchor}
					{trapFocus}
					role="dialog"
					aria-label={label}
					onOpenAutoFocus={openAutoFocus}
					onCloseAutoFocus={returnFocus}
					onInteractOutside={interactOutside}
					class={cn(
						'max-h-(--bits-floating-available-height) max-w-(--bits-floating-available-width) overflow-y-auto rounded-panel border border-line-strong bg-surface-raised text-ink shadow-panel outline-none',
						popupMotion,
						inDialog ? 'z-61' : 'z-60',
						className
					)}
				>
					{@render children()}
				</Popover.Content>
			{/if}
		</TooltipSideScope>
	</OverlayPortal>
</Popover.Root>
