<script lang="ts" generics="I extends CommandItem">
	import { untrack, type Snippet } from 'svelte';
	import { cn } from '../cn.js';
	import { popupMotion } from '../overlayMotion.js';
	import Spinner from '../Spinner.svelte';
	import { getComposer } from './composer.js';
	import type { CommandItem } from './types.js';

	type Props = {
		/** The commands that match what is typed, in the order shown. */
		items: I[];
		/** Enter or a press on a row. `complete` puts the command in the box, as Tab does. */
		onrun: (item: I, complete: () => void) => void;
		/** In place of putting `/name`, and a space where there are `args`, in the box. */
		oncomplete?: (item: I) => void;
		/** Said when there are no items, such as that there is no such command. */
		empty?: string | null;
		/** Shows `loadingText` while there are no items. */
		loading?: boolean;
		loadingText?: string;
		/** The list's accessible name. */
		label?: string;
		/** Draws what is in one row, in place of its name, arguments, note and reason. */
		row?: Snippet<[I]>;
		class?: string;
	};

	let {
		items,
		onrun,
		oncomplete,
		empty,
		loading = false,
		loadingText = 'Loading commands…',
		label = 'Commands',
		row,
		class: className
	}: Props = $props();

	const context = getComposer();
	if (!context) throw new Error("CommandMenu goes in a Composer's `menu` snippet.");
	const composer = context;
	const listId = composer.listId;

	const text = $derived(composer.text);
	const command = $derived(text.startsWith('/'));
	// Set by Escape and by a press elsewhere, until the text has stopped being a command.
	let dismissed = $derived(!command);
	const line = $derived(loading ? loadingText : (empty ?? ''));
	const open = $derived(
		command &&
			composer.visited &&
			!composer.disabled &&
			!dismissed &&
			(items.length > 0 || line !== '')
	);

	let highlighted = $state<string>();
	const active = $derived(
		Math.max(
			0,
			items.findIndex((item) => item.id === highlighted)
		)
	);
	// A row under the pointer is in view already, and scrolling to it would move it away.
	let pointed = false;
	let seen: string | undefined;

	$effect.pre(() => {
		const typed = text;
		const rows = items;
		untrack(() => {
			if (typed === seen && rows.some((item) => item.id === highlighted)) return;
			seen = typed;
			highlighted = rows[0]?.id;
			pointed = false;
		});
	});

	function complete(item: I) {
		if (oncomplete) oncomplete(item);
		else composer.setText(`/${item.name}${item.args ? ' ' : ''}`);
	}

	function run(item: I) {
		if (!item.off) onrun(item, () => complete(item));
	}

	function move(step: number) {
		pointed = false;
		highlighted = items[(active + step + items.length) % items.length]?.id;
	}

	function onkeydown(event: KeyboardEvent): boolean {
		if (!open || event.isComposing) return false;
		if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return false;
		const item = items[active];
		if (event.key === 'Escape') dismissed = true;
		else if (!item) return false;
		else if (event.key === 'ArrowDown') move(1);
		else if (event.key === 'ArrowUp') move(-1);
		else if (event.key === 'Tab') {
			const before = text;
			complete(item);
			// Nothing was left to complete, so Tab goes on to the next control.
			return composer.text !== before;
		} else if (event.key === 'Enter') run(item);
		else return false;
		return true;
	}

	$effect(() =>
		composer.register({
			onkeydown,
			get activeId() {
				return open && items.length ? `${listId}-${active}` : undefined;
			}
		})
	);

	// On the release, as a scroll also begins with a press but ends in `pointercancel`.
	$effect(() => {
		const root = composer.root;
		if (!open || !root) return;
		let outside = false;
		const down = (event: PointerEvent) => (outside = !root.contains(event.target as Node | null));
		const up = () => {
			if (outside) dismissed = true;
		};
		const cancel = () => (outside = false);
		document.addEventListener('pointerdown', down, true);
		document.addEventListener('pointerup', up, true);
		document.addEventListener('pointercancel', cancel, true);
		return () => {
			document.removeEventListener('pointerdown', down, true);
			document.removeEventListener('pointerup', up, true);
			document.removeEventListener('pointercancel', cancel, true);
		};
	});

	let list = $state<HTMLDivElement>();
	let under = $state(false);
	let room = $state(0);

	function measure() {
		const frame = composer.frame;
		if (!frame) return;
		const { top, bottom } = frame.getBoundingClientRect();
		// A phone's keyboard moves and shrinks what is visible, not the page.
		const viewport = window.visualViewport;
		const visibleTop = viewport?.offsetTop ?? 0;
		const above = top - visibleTop - 8;
		const below = visibleTop + (viewport?.height ?? window.innerHeight) - bottom - 8;
		under = above < 120 && below > above;
		room = Math.max(0, under ? below : above);
	}

	// Before the list is drawn, or the first scroll to the highlighted row would find it without a height.
	$effect.pre(() => {
		const frame = composer.frame;
		if (!open || !frame) return;
		const viewport = window.visualViewport;
		// The box grows and shrinks with its text, which moves its top.
		const observer = new ResizeObserver(measure);
		observer.observe(frame);
		window.addEventListener('resize', measure);
		window.addEventListener('scroll', measure, true);
		viewport?.addEventListener('resize', measure);
		viewport?.addEventListener('scroll', measure);
		untrack(measure);
		return () => {
			observer.disconnect();
			window.removeEventListener('resize', measure);
			window.removeEventListener('scroll', measure, true);
			viewport?.removeEventListener('resize', measure);
			viewport?.removeEventListener('scroll', measure);
		};
	});

	// By `scrollTop`, as `scrollIntoView` would move the page too.
	$effect(() => {
		const index = active;
		void [text, items, room];
		if (!list || pointed) return;
		const chosen = list.children[index];
		if (!(chosen instanceof HTMLElement)) return;
		const edge = parseFloat(getComputedStyle(list).paddingTop);
		const top = chosen.offsetTop - edge;
		const bottom = chosen.offsetTop + chosen.offsetHeight + edge;
		if (top < list.scrollTop) list.scrollTop = top;
		else if (bottom > list.scrollTop + list.clientHeight)
			list.scrollTop = bottom - list.clientHeight;
	});
</script>

{#if open}
	<!-- A press anywhere on the list leaves the focus in the box. -->
	<div
		role="presentation"
		data-side={under ? 'bottom' : 'top'}
		data-state="open"
		onmousedown={(event) => event.preventDefault()}
		style:--room="{room}px"
		class={cn(
			'@container absolute -inset-x-px z-20 flex max-h-[min(20rem,var(--room))] flex-col overflow-hidden rounded-panel border border-line bg-surface-raised shadow-panel',
			under
				? 'top-[calc(100%_+_--spacing(1.5)_+_1px)]'
				: 'bottom-[calc(100%_+_--spacing(1.5)_+_1px)]',
			popupMotion,
			className
		)}
	>
		{#if items.length}
			<div
				bind:this={list}
				id={listId}
				role="listbox"
				tabindex="-1"
				aria-label={label}
				class="relative min-h-0 overflow-y-auto overscroll-contain p-1"
			>
				{#each items as item, index (item.id)}
					<!-- The box keeps the focus and takes the keys for the rows. -->
					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<div
						id="{listId}-{index}"
						role="option"
						tabindex="-1"
						aria-selected={index === active}
						aria-disabled={item.off ? 'true' : undefined}
						onpointermove={() => {
							pointed = true;
							highlighted = item.id;
						}}
						onclick={() => run(item)}
						class={cn(
							'flex min-h-9 cursor-pointer items-center rounded-control px-2.25 py-1 text-sm text-ink select-none touch:min-h-touch',
							index === active && 'bg-surface-hover',
							item.off && 'cursor-default text-ink-faint'
						)}
					>
						{#if row}
							<span class="min-w-0 flex-1">{@render row(item)}</span>
						{:else}
							<span class="flex min-w-0 flex-1 flex-col @md:flex-row @md:items-baseline @md:gap-4">
								<span class="flex min-w-0 items-baseline gap-2 @md:max-w-[65%] @md:shrink-0">
									<span class="max-w-full shrink-0 truncate font-medium">/{item.name}</span>
									{#if item.args}
										<span class={cn('min-w-0 truncate', !item.off && 'text-ink-muted')}>
											{item.args}
										</span>
									{/if}
									{#if item.tag}
										<span class={cn('shrink-0 text-xs', !item.off && 'text-ink-muted')}>
											{item.tag}
										</span>
									{/if}
								</span>
								{#if item.off || item.note}
									<span class="min-w-0 truncate text-xs text-ink-muted @md:ml-auto @md:text-sm">
										{item.off || item.note}
									</span>
								{/if}
							</span>
						{/if}
					</div>
				{/each}
			</div>
		{:else}
			<div class="flex min-h-11 items-center gap-2 px-3.25 py-2 text-sm text-ink-muted">
				{#if loading}
					<span aria-hidden="true" class="flex"><Spinner /></span>
				{/if}
				<span class="min-w-0 wrap-break-word">{line}</span>
			</div>
		{/if}
	</div>
{/if}
<span class="sr-only top-0 left-0" role="status">{open && !items.length ? line : ''}</span>
