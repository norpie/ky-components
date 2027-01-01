<script module lang="ts">
	/** What every row of a menu shares. In a sheet it is 48 px high with larger text and icons. */
	export const menuRow = [
		'flex cursor-pointer items-center gap-3 rounded-[calc(var(--radius-panel)-var(--spacing))] px-3 py-1.5 text-sm wrap-anywhere text-ink outline-none',
		'active:bg-surface-active data-highlighted:bg-surface-hover data-highlighted:text-ink',
		'data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-disabled:active:bg-transparent',
		'in-data-sheet:min-h-touch-row in-data-sheet:gap-4 in-data-sheet:text-base in-data-sheet:[&_svg]:size-4.5'
	].join(' ');
</script>

<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { createOverlay } from './overlay.svelte.js';
	import { popupMotion } from './overlayMotion.js';
	import SheetFrame from './SheetFrame.svelte';
	import TooltipSideScope from './TooltipSideScope.svelte';

	interface Props {
		open: boolean;
		onclose: () => void;
		/** Where the focus goes when the menu closes and nothing else has taken it. */
		trigger: HTMLElement | null;
		children: Snippet;
		/** At the top of the sheet. */
		title?: string;
		description?: string;
		sheet: boolean;
		history: boolean;
		closeLabel?: string;
		side?: 'top' | 'right' | 'bottom' | 'left';
		align?: 'start' | 'center' | 'end';
		sideOffset?: number;
		alignOffset?: number;
		/** Of the floating menu. */
		class?: string;
		/** The caller's class, which also goes on the sheet's body. */
		contentClass?: string;
	}

	let {
		open,
		onclose,
		trigger,
		children,
		title,
		description,
		sheet,
		history,
		closeLabel,
		side,
		align,
		sideOffset,
		alignOffset,
		class: className,
		contentClass
	}: Props = $props();

	const uid = $props.id();
	const overlay = createOverlay({
		open: () => open,
		close: () => onclose(),
		sheet: () => sheet,
		history: () => history
	});

	// bits-ui picks the row a press ends on. That suits a floating menu opened by holding the button
	// down, but in a sheet a drag from one row would pick another.
	let pressed: Element | null = null;
	const rowOf = (event: Event) => (event.target as Element).closest('[role^=menuitem]');
	const pressRow = {
		onpointerdowncapture: (event: PointerEvent) => (pressed = rowOf(event)),
		onpointerupcapture: (event: PointerEvent) => {
			const row = rowOf(event);
			if (row && row !== pressed) event.stopPropagation();
		}
	};

	// bits-ui leaves the focus on the body after a press outside.
	function returnFocus(event: Event) {
		if (document.activeElement !== document.body || !trigger) return;
		event.preventDefault();
		trigger.focus();
	}
</script>

{#snippet heading()}
	<span id="{uid}-title">{title}</span>
{/snippet}

{#snippet summary()}
	<span id="{uid}-description">{description}</span>
{/snippet}

<!-- bits-ui leaves the content's `id` off the element, and then finds no menu to type a letter in. -->
<DropdownMenu.Portal>
	<TooltipSideScope side="right">
		{#if overlay.sheet}
			<DropdownMenu.ContentStatic
				id="{uid}-content"
				interactOutsideBehavior="ignore"
				onCloseAutoFocus={returnFocus}
			>
				{#snippet child({ props, open: shown })}
					<SheetFrame
						props={{
							...props,
							...pressRow,
							id: `${uid}-content`,
							'aria-labelledby': title ? `${uid}-title` : trigger?.id,
							'aria-describedby': description ? `${uid}-description` : undefined
						}}
						open={shown}
						{onclose}
						{closeLabel}
						title={title ? heading : undefined}
						description={description ? summary : undefined}
						bodyClass={cn('p-2 wrap-anywhere', contentClass)}
						layer="z-70"
					>
						{@render children()}
					</SheetFrame>
				{/snippet}
			</DropdownMenu.ContentStatic>
		{:else}
			<DropdownMenu.Content
				id="{uid}-content"
				{side}
				{align}
				{sideOffset}
				{alignOffset}
				aria-labelledby={trigger?.id}
				onCloseAutoFocus={returnFocus}
				class={cn(
					'z-70 max-h-(--bits-floating-available-height) max-w-(--bits-floating-available-width) overflow-y-auto rounded-panel border border-line-strong bg-surface-raised p-1 shadow-panel outline-none',
					popupMotion,
					className,
					contentClass
				)}
			>
				{#snippet child({ props, wrapperProps })}
					<div {...wrapperProps}>
						<div {...props} id="{uid}-content">
							{@render children()}
						</div>
					</div>
				{/snippet}
			</DropdownMenu.Content>
		{/if}
	</TooltipSideScope>
</DropdownMenu.Portal>
