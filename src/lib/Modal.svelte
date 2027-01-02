<script lang="ts">
	import { Dialog } from 'bits-ui';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import {
		dialogContent,
		dialogDescription,
		dialogOverlay,
		dialogTitle,
		ignoreToaster,
		type DialogAttributes
	} from './dialog.js';
	import { iconButtonClass } from './iconButton.js';
	import { createOverlay } from './overlay.svelte.js';
	import SheetFrame from './SheetFrame.svelte';
	import TooltipSideScope from './TooltipSideScope.svelte';

	const widths = {
		sm: 'w-[min(26.25rem,calc(100vw-2rem))]',
		md: 'w-[min(31.25rem,calc(100vw-2rem))]',
		lg: 'w-[min(40rem,calc(100vw-2rem))]',
		xl: 'w-[min(72rem,calc(100vw-2rem))]'
	};

	interface Props extends DialogAttributes {
		open?: boolean;
		title: string;
		description?: string;
		/**
		 * `sm` is as narrow as a confirmation, `md` is for a form, `lg` for two columns and `xl` for a wide
		 * table or a calendar. A sheet has one width.
		 */
		size?: 'sm' | 'md' | 'lg' | 'xl';
		/**
		 * Stays in view under the content, which scrolls: for the deciding buttons. A submit button here
		 * names its form with `form="id"`.
		 */
		footer?: Snippet;
		/**
		 * Opens as a sheet from the bottom edge on a phone or a touch screen. Set false to keep it
		 * centred.
		 */
		sheet?: boolean;
		/**
		 * Whether a press outside closes it, and a pull when it is a sheet. Set false where that would lose
		 * what was typed: then only the close button, Escape, Back and the app close it.
		 */
		dismissible?: boolean;
		/** Whether Back closes it, as a sheet or on a touch screen. */
		history?: boolean;
		/** Of the close button. */
		closeLabel?: string;
		/**
		 * On opening, focus moves into the dialog and stays there until it closes. Set false only for a
		 * dialog shown open as an illustration: it then neither takes focus nor holds it, does not lock
		 * the page's scroll and leaves Back alone.
		 */
		trapFocus?: boolean;
		children: Snippet;
	}

	let {
		open = $bindable(),
		title,
		description,
		size = 'md',
		footer,
		sheet = true,
		dismissible = true,
		history: useHistory = true,
		closeLabel = 'Close',
		trapFocus = true,
		children,
		...rest
	}: Props = $props();

	const isOpen = $derived(open ?? false);
	let content = $state<HTMLElement | null>(null);

	const overlay = createOverlay({
		open: () => isOpen,
		close: () => (open = false),
		sheet: () => sheet,
		history: () => useHistory && trapFocus,
		backs: 'touch'
	});

	// bits-ui focuses the first control in the next frame, right after this returns. In a dialog too tall
	// for the window that can scroll the start of the content out of sight, so the dialog itself takes
	// the focus instead.
	function startAtTop() {
		queueMicrotask(() =>
			requestAnimationFrame(() => {
				const body = content?.querySelector('[data-dialog-body], [data-sheet-body]');
				if (!body?.scrollTop) return;
				content?.focus({ preventScroll: true });
				body.scrollTop = 0;
			})
		);
	}

	function interactOutside(event: Event) {
		if (dismissible) ignoreToaster(event);
		else event.preventDefault();
	}

	function openAutoFocus(event: Event) {
		if (trapFocus) startAtTop();
		else event.preventDefault();
	}
</script>

{#snippet heading()}
	<Dialog.Title>{title}</Dialog.Title>
{/snippet}

{#snippet summary()}
	<Dialog.Description>{description}</Dialog.Description>
{/snippet}

<!-- A plain block, so its margin collapses with one the content's first element already has. -->
{#snippet body()}
	<div class="mt-4">{@render children()}</div>
{/snippet}

<Dialog.Root bind:open={() => isOpen, (next) => (open = next)}>
	{#key overlay.place}
		<Dialog.Portal>
			<TooltipSideScope side="right">
				{#if overlay.sheet}
					<Dialog.Content
						{...rest}
						bind:ref={content}
						{trapFocus}
						preventScroll={trapFocus}
						onOpenAutoFocus={openAutoFocus}
						interactOutsideBehavior="ignore"
					>
						{#snippet child({ props, open: shown })}
							<SheetFrame
								{props}
								open={shown}
								onclose={() => (open = false)}
								title={heading}
								description={description ? summary : undefined}
								{footer}
								{closeLabel}
								{dismissible}
								pull={dismissible}
								bodyClass="pt-0"
								layer="z-61"
							>
								{@render body()}
							</SheetFrame>
						{/snippet}
					</Dialog.Content>
				{:else}
					<Dialog.Overlay class={dialogOverlay} />
					<Dialog.Content
						{...rest}
						bind:ref={content}
						{trapFocus}
						preventScroll={trapFocus}
						onOpenAutoFocus={openAutoFocus}
						onInteractOutside={interactOutside}
						class={cn(dialogContent, 'flex flex-col text-ink', widths[size])}
					>
						<div class="shrink-0 pt-5 pr-16 pl-6">
							<Dialog.Title class={dialogTitle}>{title}</Dialog.Title>
						</div>
						<div data-dialog-body class="min-h-0 overflow-y-auto overscroll-contain px-6 pb-6">
							{#if description}
								<Dialog.Description class={dialogDescription}>{description}</Dialog.Description>
							{/if}
							{@render body()}
						</div>
						{#if footer}
							<div class="shrink-0 border-t border-line px-6 py-3.5">{@render footer()}</div>
						{/if}
						<!-- Last, so that the focus starts on the content's first control. -->
						<Dialog.Close
							aria-label={closeLabel}
							class={cn(iconButtonClass({ size: 'md' }), 'absolute top-4 right-3.5')}
						>
							<XIcon size="1.25rem" weight="light" aria-hidden="true" />
						</Dialog.Close>
					</Dialog.Content>
				{/if}
			</TooltipSideScope>
		</Dialog.Portal>
	{/key}
</Dialog.Root>
