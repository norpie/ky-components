<script lang="ts">
	import type { Snippet } from 'svelte';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import { trackBottomBar } from './bottomBar.js';
	import Button from './Button.svelte';
	import { cn } from './cn.js';
	import { dragToClose } from './dragToClose.js';
	import { iconButtonClass } from './iconButton.js';
	import { watchKeyboard } from './keyboard.js';

	interface Props {
		/** The props of the bits-ui content, which go on the sheet itself. */
		props: Record<string, unknown>;
		open: boolean;
		onclose: () => void;
		title?: string | Snippet;
		description?: string | Snippet;
		/** Stays in view above the body, such as a search field. */
		head?: Snippet;
		/** The id and name of a list of options, whose role goes from the sheet to the box around its rows. */
		list?: { id: string; 'aria-label'?: string; 'aria-labelledby'?: string };
		children: Snippet;
		/** Stays in view under the body. */
		footer?: Snippet;
		/** Of the close button, which shows when it has the keyboard focus, or always without `pull`. */
		closeLabel?: string;
		/**
		 * The class the caller wrote for the floating form. Its widths and heights don't count in a
		 * sheet.
		 */
		bodyClass?: string;
		/** The z-index class of the scrim and the sheet, which are stacked in document order. */
		layer: string;
		/** False where bits-ui draws the overlay. */
		scrim?: boolean;
		/** Whether a press on the scrim closes it. */
		dismissible?: boolean;
		/** Whether a pull closes it. Without it the sheet needs a title, which the close button stands beside. */
		pull?: boolean;
	}

	let {
		props,
		open,
		onclose,
		title,
		description,
		head,
		list,
		children,
		footer,
		closeLabel = 'Close',
		bodyClass,
		layer,
		scrim = true,
		dismissible = true,
		pull = true
	}: Props = $props();

	const drag = dragToClose(() => onclose());

	// The scrim closes the sheet, unless the press began before it was there. bits-ui's own press outside
	// misses a quick tap, so what is drawn in here turns that off with `interactOutsideBehavior`.
	let pressed = false;
	function press() {
		if (pressed && dismissible) onclose();
		pressed = false;
	}

	// A menu opens as the finger lifts, and the click of that tap goes to what is under the finger by
	// then: a row, when the sheet doesn't slide in. A screen reader may click without a press before it.
	// Its clicks have no pointer type, or in an older Safari, where no click has one, come later.
	function ownClicks(sheet: HTMLElement) {
		let inside = false;
		let lifted = performance.now();
		const down = (event: Event) => (inside = sheet.contains(event.target as Node));
		const up = () => (lifted = performance.now());
		const click = (event: MouseEvent) => {
			const pointerless = event.detail === 0 || (event as PointerEvent).pointerType === '';
			if (inside || pointerless || event.timeStamp - lifted > 500) return;
			event.preventDefault();
			event.stopPropagation();
		};
		document.addEventListener('pointerdown', down, true);
		document.addEventListener('pointerup', up, true);
		sheet.addEventListener('click', click, true);
		return () => {
			document.removeEventListener('pointerdown', down, true);
			document.removeEventListener('pointerup', up, true);
			sheet.removeEventListener('click', click, true);
		};
	}

	let keyboard = $state(0);

	// With the keyboard up on a phone held sideways, 85% of the window leaves no room for a row.
	const sheetHeight =
		'max(85dvh - var(--keyboard-height), min(16rem, 100dvh - var(--keyboard-height) - var(--spacing-safe-top)))';

	const aboveKeyboard = () => watchKeyboard((height) => (keyboard = height));
</script>

{#snippet text(value: string | Snippet)}
	{#if typeof value === 'string'}{value}{:else}{@render value()}{/if}
{/snippet}

{#if scrim}
	<div
		data-sheet-scrim
		role="presentation"
		onpointerdown={() => (pressed = true)}
		onclick={press}
		data-state={open ? 'open' : 'closed'}
		class={cn(
			'pointer-events-auto fixed inset-0 bg-scrim transition-opacity duration-slow ease-enter starting:opacity-0',
			'data-[state=closed]:opacity-0 data-[state=closed]:duration-base data-[state=closed]:ease-leave',
			layer
		)}
	></div>
{/if}
<div
	{...props}
	{...list && { id: undefined, role: undefined }}
	{@attach pull ? drag : undefined}
	{@attach ownClicks}
	{@attach aboveKeyboard}
	style:--keyboard-height="{keyboard}px"
	style:--sheet-height={sheetHeight}
	data-sheet
	class={cn(
		'fixed inset-x-0 bottom-(--keyboard-height,0px) mx-auto flex max-h-(--sheet-height) w-full max-w-[40rem] flex-col',
		'rounded-t-[1rem] border-t border-line-strong bg-surface-raised text-ink shadow-panel outline-none sm:border-x',
		'transition-[translate,opacity] duration-slow ease-enter data-[state=closed]:duration-base data-[state=closed]:ease-leave',
		'motion-safe:data-[state=closed]:translate-y-full motion-safe:starting:translate-y-full',
		'motion-reduce:transition-opacity motion-reduce:data-[state=closed]:opacity-0 motion-reduce:starting:opacity-0',
		'data-dragging:transition-none',
		layer
	)}
>
	<div
		data-sheet-handle={pull ? '' : undefined}
		class={cn(
			'shrink-0 pt-2',
			pull && 'cursor-grab touch-none select-none',
			title ? 'border-b border-line pb-3.5' : 'pb-2'
		)}
	>
		<!-- The bar's height and the close button's room stay without them: `pull` can change while open. -->
		<div
			aria-hidden="true"
			class={cn('mx-auto h-[0.25rem] w-[2.25rem] rounded-full', pull && 'bg-line-strong')}
		></div>
		{#if title}
			<div class="pt-3 pr-14 pl-5 text-lg font-semibold wrap-anywhere">{@render text(title)}</div>
		{/if}
		{#if description}
			<div class="px-5 text-sm wrap-anywhere text-ink-muted">{@render text(description)}</div>
		{/if}
	</div>
	{@render head?.()}
	<div data-sheet-body class="min-h-0 overflow-y-auto overscroll-contain">
		<!-- Inline styles, so that a size in `bodyClass` loses whatever its specificity. -->
		<div
			role={list && 'listbox'}
			{...list}
			class={cn('px-5 py-4', bodyClass)}
			style="width: auto; min-width: 0; max-width: none; height: auto; max-height: none"
		>
			{@render children()}
		</div>
		{#if !footer}
			<div class="h-safe-bottom"></div>
		{/if}
	</div>
	{#if footer}
		<div {@attach trackBottomBar} class="shrink-0 border-t border-line">
			<div class="px-5 py-3">{@render footer()}</div>
			<div class="h-safe-bottom"></div>
		</div>
	{/if}
	<!-- Last, so that the focus starts on the content's first control. A menu takes the focus itself, which
	     bits-ui gives to anything in it that Tab can reach. -->
	{#if pull}
		<Button
			tabindex={props.role === 'menu' ? -1 : undefined}
			onclick={() => onclose()}
			class="absolute top-2 right-3 bg-surface-raised not-focus-visible:sr-only"
		>
			{closeLabel}
		</Button>
	{:else}
		<button
			type="button"
			aria-label={closeLabel}
			onclick={() => onclose()}
			class={cn(iconButtonClass({ size: 'md' }), 'absolute top-4 right-2.5')}
		>
			<XIcon size="1.25rem" weight="light" aria-hidden="true" />
		</button>
	{/if}
</div>
