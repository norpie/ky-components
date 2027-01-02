<script lang="ts" generics="I extends PaletteItem">
	import { Command, Dialog } from 'bits-ui';
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';
	import { untrack, type Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { dialogOverlay, ignoreToaster } from './dialog.js';
	import { watchKeyboard } from './keyboard.js';
	import { createOverlay } from './overlay.svelte.js';
	import OverlayPortal from './OverlayPortal.svelte';
	import { dialogMotion } from './overlayMotion.js';
	import Spinner from './Spinner.svelte';
	import TooltipSideScope from './TooltipSideScope.svelte';
	import type { PaletteGroup, PaletteItem } from './types.js';

	type Props = {
		open?: boolean;
		/** What has been typed. Emptied when the palette closes. */
		query?: string;
		/** Shown in the order given: the app does the matching. Item ids are unique across groups. */
		groups: PaletteGroup<I>[];
		/** The accessible name of the dialog and of its input. */
		label?: string;
		placeholder?: string;
		/** A row's content, in place of its icon, label and detail. */
		row?: Snippet<[I]>;
		/**
		 * Called when an item is chosen, other than a link opened elsewhere with a modifier held.
		 * Returning false keeps the palette open.
		 */
		onselect?: (item: I) => boolean | void;
		/**
		 * Keys that open and close the palette, such as `mod+k` (Command on a Mac, Control elsewhere).
		 * A key without a modifier, such as `/`, is ignored while typing. Null for none.
		 */
		shortcut?: string | string[] | null;
		loading?: boolean;
		/** Shown while nothing has been typed. */
		hint?: string;
		/** Shown when what was typed found nothing. */
		empty?: string;
		/** Shown when the search failed, in place of `empty`. */
		error?: string;
		/** The app's own panel, in place of the list. */
		children?: Snippet;
		/** Whether Back closes it on a phone or a touch screen. */
		history?: boolean;
		/** Merged onto the dialog. */
		class?: string;
	};

	let {
		open = $bindable(false),
		query = $bindable(''),
		groups,
		label = 'Search',
		placeholder = 'Search',
		row,
		onselect,
		shortcut = 'mod+k',
		loading = false,
		hint,
		empty = 'No results',
		error,
		children,
		history: useHistory = true,
		class: className
	}: Props = $props();

	const overlay = createOverlay({
		open: () => open,
		close: () => (open = false),
		sheet: () => false,
		history: () => useHistory,
		backs: 'touch'
	});

	let keyboard = $state(0);
	$effect(() => {
		if (open) return watchKeyboard((height) => (keyboard = height));
	});

	const shown = $derived(groups.filter((group) => group.items.length > 0 || group.note));
	const typed = $derived(query.trim() !== '');
	const nothing = $derived(typed && !loading && shown.length === 0);
	const notes = $derived(
		shown
			.filter((group) => group.note)
			.map((group) => `${group.label}: ${group.note}`)
			.join(' ')
	);

	// Once it has faded out, so that the whole list doesn't come back in the meantime.
	let used = false;
	function reset() {
		if (!used) return;
		used = false;
		query = '';
		highlighted = '';
		movedAt = undefined;
	}
	$effect.pre(() => {
		if (!open) return;
		untrack(reset);
		used = true;
	});

	let highlighted = $state('');
	/** What had been typed when the arrows or the pointer last moved the highlight. */
	let movedAt: string | undefined;

	const moves = ['ArrowUp', 'ArrowDown', 'Home', 'End'];

	const enabled = $derived(
		groups.flatMap((group) => group.items.filter((item) => !item.disabled).map((item) => item.id))
	);

	// The list goes back to its first item whenever items arrive, which would take the highlight
	// from whoever had moved it.
	function highlight(next: string) {
		if (movedAt === query && next !== highlighted && enabled.includes(highlighted)) return;
		highlighted = next;
	}

	// It does not do so when the highlighted item goes and none arrives. An effect, so that the rows
	// are in the page when the input looks for the one to name.
	$effect(() => {
		if (open && !enabled.includes(highlighted)) highlighted = enabled[0] ?? '';
	});

	function beforeMove(event: KeyboardEvent) {
		if (moves.includes(event.key)) movedAt = undefined;
		openSelectedElsewhere(event);
	}

	// On the dialog, so that it runs after the list has moved.
	function afterMove(event: KeyboardEvent) {
		if (moves.includes(event.key)) movedAt = query;
	}

	function point(item: I) {
		if (item.disabled) return;
		highlighted = item.id;
		movedAt = query;
	}

	const itemClass =
		'flex min-h-9 min-w-0 cursor-pointer items-center gap-2.5 rounded-control px-2.25 py-1.5 text-sm text-ink no-underline select-none data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-selected:bg-surface-hover touch:min-h-touch';

	function elsewhere(event: MouseEvent) {
		return event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
	}

	function choose(item: I, event: MouseEvent) {
		if (item.disabled || (item.href !== undefined && elsewhere(event))) return;
		chosen = true;
		if (onselect?.(item) === false) {
			chosen = false;
			movedTo = undefined;
			return;
		}
		// A link taken out of the page during its own click is not followed.
		if (item.href === undefined) open = false;
		else setTimeout(() => (open = false));
	}

	let dialog = $state<HTMLElement | null>(null);
	let opener: Element | null = null;
	let chosen = false;
	/** Where the app put the focus after an item was chosen. The open dialog takes it back at once. */
	let movedTo: HTMLElement | undefined;

	function opened() {
		opener = document.activeElement;
		chosen = false;
		movedTo = undefined;
	}

	function focusMoved(event: FocusEvent) {
		const target = event.target;
		if (chosen && target instanceof HTMLElement && !dialog?.contains(target)) movedTo = target;
	}

	// The dialog's own return of the focus would scroll to the opener, away from where the item led.
	function returnFocus(event: Event) {
		if (!chosen) return;
		event.preventDefault();
		chosen = false;
		const target = movedTo?.isConnected ? movedTo : opener;
		if (target instanceof HTMLElement) target.focus({ preventScroll: true });
	}

	// Enter reaches an item as a click without the keys that were held.
	function openSelectedElsewhere(event: KeyboardEvent) {
		if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey)) return;
		const input = event.currentTarget as HTMLElement;
		const id = input.getAttribute('aria-activedescendant');
		const href = id ? document.getElementById(id)?.getAttribute('href') : null;
		if (!href) return;
		event.preventDefault();
		event.stopPropagation();
		window.open(href, '_blank', 'noopener');
	}

	function pressed(event: KeyboardEvent, keys: string) {
		const parts = keys.toLowerCase().split('+');
		const key = parts.pop();
		// Chrome's autofill sends a `keydown` without a key.
		if (event.key?.toLowerCase() !== key) return false;
		const mac = /Mac|iPhone|iPad/.test(navigator.platform);
		const wanted = new Set(parts.map((part) => (part === 'mod' ? (mac ? 'meta' : 'ctrl') : part)));
		if (wanted.size === 0) {
			const target = event.target as Element;
			const taken = target.closest(
				'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="dialog"], [role="alertdialog"], [role="menu"]'
			);
			return !taken && !event.ctrlKey && !event.metaKey && !event.altKey;
		}
		return (
			event.ctrlKey === wanted.has('ctrl') &&
			event.metaKey === wanted.has('meta') &&
			event.altKey === wanted.has('alt') &&
			event.shiftKey === wanted.has('shift')
		);
	}

	function toggle(event: KeyboardEvent) {
		if (shortcut === null || event.defaultPrevented || event.isComposing) return;
		if (![shortcut].flat().some((keys) => pressed(event, keys))) return;
		event.preventDefault();
		if (!event.repeat) open = !open;
	}
</script>

<svelte:window onkeydown={toggle} />
<svelte:document onfocusin={focusMoved} />

{#snippet content(item: I)}
	{#if row}
		{@render row(item)}
	{:else}
		{#if item.icon}
			<span class="flex shrink-0 text-ink-muted">
				<item.icon size={18} weight="light" />
			</span>
		{/if}
		<span class="min-w-0 flex-1 truncate">{item.label}</span>
		{#if item.detail}
			<span class="max-w-1/2 shrink-0 truncate text-xs text-ink-muted">{item.detail}</span>
		{/if}
	{/if}
{/snippet}

<Dialog.Root
	bind:open={() => open ?? false, (next) => (open = next)}
	onOpenChangeComplete={(isOpen) => !isOpen && reset()}
>
	<OverlayPortal {overlay}>
		<TooltipSideScope side="right">
			<Dialog.Overlay class={dialogOverlay} />
			<Dialog.Content
				class={cn(
					'fixed top-[12vh] left-1/2 z-61 flex max-h-[min(32rem,76vh)] w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 flex-col overflow-hidden rounded-panel border border-line-strong bg-surface-raised text-ink shadow-panel',
					'max-md:top-0 max-md:left-0 max-md:h-[calc(100dvh-var(--keyboard-height,0px))] max-md:max-h-none max-md:w-full max-md:translate-x-0 max-md:rounded-none max-md:border-0 max-md:pt-safe-top max-md:pb-safe-bottom',
					dialogMotion,
					// Shrinking a full screen would show the page at its edges.
					'max-md:motion-safe:data-[state=closed]:scale-100 max-md:motion-safe:starting:scale-100',
					className
				)}
				style="--keyboard-height: {keyboard}px"
				bind:ref={dialog}
				onOpenAutoFocus={opened}
				onCloseAutoFocus={returnFocus}
				onInteractOutside={ignoreToaster}
				onkeydown={afterMove}
				preventScroll
			>
				<Dialog.Title class="sr-only top-0 left-0">{label}</Dialog.Title>
				<Command.Root
					{label}
					bind:value={() => highlighted, highlight}
					shouldFilter={false}
					vimBindings={false}
					loop
					class={cn('flex min-h-0 flex-col', children ? 'shrink-0' : 'flex-auto')}
				>
					<div class="flex shrink-0 items-center gap-2.5 border-b border-line px-3.25">
						<MagnifyingGlassIcon
							size={18}
							weight="light"
							class="shrink-0 text-ink-muted"
							aria-hidden="true"
						/>
						<Command.Input
							bind:value={query}
							{placeholder}
							class="h-12 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus-visible:outline-none touch:text-base"
							onkeydown={beforeMove}
						/>
						{#if loading}
							<Spinner label="Searching" />
						{/if}
						<Dialog.Close
							class="min-h-touch shrink-0 rounded-control px-1.5 text-sm font-medium text-ink md:hidden"
						>
							Close
						</Dialog.Close>
					</div>
					{#if !children}
						<Command.List
							aria-label={label}
							class="min-h-0 flex-initial scroll-py-1.25 overflow-y-auto overscroll-contain"
						>
							<!-- A press leaves the focus in the input, where typing goes on when the palette stays open. -->
							<Command.Viewport
								class={cn(shown.length > 0 && 'p-1.25')}
								onmousedown={(event: MouseEvent) => event.preventDefault()}
							>
								{#each shown as group (group.label)}
									<!-- A constant changes only with its text, where the item's own field would register the
								     row again each time the app passes new objects. -->
									{@const name = `group:${group.label}`}
									<Command.Group value={name}>
										<Command.GroupHeading
											class="px-2.25 pt-2 pb-1 text-xs font-medium text-ink-muted"
										>
											{group.label}
										</Command.GroupHeading>
										<Command.GroupItems>
											{#each group.items as item (item.id)}
												{@const id = item.id}
												{#if item.href !== undefined && !item.disabled}
													<Command.LinkItem
														value={id}
														href={item.href}
														tabindex={-1}
														class={itemClass}
														onpointermove={() => point(item)}
														onclick={(event: MouseEvent) => choose(item, event)}
													>
														{@render content(item)}
													</Command.LinkItem>
												{:else}
													<Command.Item
														value={id}
														disabled={item.disabled}
														class={itemClass}
														onpointermove={() => point(item)}
														onclick={(event: MouseEvent) => choose(item, event)}
													>
														{@render content(item)}
													</Command.Item>
												{/if}
											{/each}
										</Command.GroupItems>
										{#if group.note}
											<p aria-hidden="true" class="px-2.25 py-1.5 text-sm text-ink-muted">
												{group.note}
											</p>
										{/if}
									</Command.Group>
								{/each}
							</Command.Viewport>
						</Command.List>
						{#if !typed && hint}
							<p class="shrink-0 px-3.25 py-3 text-sm text-ink-muted">{hint}</p>
						{/if}
						<div role="status" class="shrink-0">
							{#if error && !loading}
								<p class="px-3.25 py-3 text-sm text-red">{error}</p>
							{:else if nothing}
								<p class="px-3.25 py-3 text-sm text-ink-muted">{empty}</p>
							{/if}
							<span class="sr-only top-0 left-0">{notes}</span>
						</div>
					{/if}
				</Command.Root>
				{#if children}
					<div class="min-h-0 flex-auto overflow-y-auto overscroll-contain">
						{@render children()}
					</div>
				{/if}
			</Dialog.Content>
		</TooltipSideScope>
	</OverlayPortal>
</Dialog.Root>
