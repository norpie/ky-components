<script lang="ts">
	import { Popover } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { ignoreToaster } from './dialog.js';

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
		class: className
	}: Props = $props();

	let isOpen = $derived(open ?? false);
	let triggerNode = $state<HTMLElement | null>(null);

	// A popover opened from a dialog has to be on the dialog's content layer, or it opens behind it.
	// The others stay below that, so that a Modal opened later from their content covers them.
	const inDialog = $derived(isOpen && Boolean((anchor ?? triggerNode)?.closest('[role="dialog"]')));

	function returnFocus(event: Event) {
		if (!anchor) return;
		event.preventDefault();
		anchor.focus({ preventScroll: true });
	}
</script>

<Popover.Root bind:open={() => isOpen, (next) => (open = next)}>
	{#if trigger}
		<Popover.Trigger bind:ref={triggerNode}>
			{#snippet child({ props })}
				{@render trigger(props)}
			{/snippet}
		</Popover.Trigger>
	{/if}
	<Popover.Portal>
		<Popover.Content
			{align}
			sideOffset={5}
			{collisionPadding}
			customAnchor={anchor}
			{trapFocus}
			role="dialog"
			aria-label={label}
			onOpenAutoFocus={(event) => {
				if (!trapFocus) event.preventDefault();
			}}
			onCloseAutoFocus={returnFocus}
			onInteractOutside={(event) => {
				ignoreToaster(event);
				if (keepOpen) event.preventDefault();
			}}
			class={cn(
				'max-h-(--bits-floating-available-height) max-w-(--bits-floating-available-width) overflow-y-auto rounded-panel border border-line-strong bg-surface-raised text-ink shadow-panel outline-none',
				inDialog ? 'z-61' : 'z-60',
				className
			)}
		>
			{@render children()}
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>
