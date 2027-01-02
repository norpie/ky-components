<script lang="ts">
	import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';
	import { tick, untrack, type Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import { backStack } from '../backStack.js';
	import Button from '../Button.svelte';
	import { cn } from '../cn.js';

	interface Props {
		/** The list, in a pane that scrolls by itself. */
		list: Snippet;
		/**
		 * What is open, in a pane that scrolls by itself. `close` goes back to the list. With one pane
		 * at a time it is drawn until it has slid out, so keep what it shows when `open` turns false.
		 */
		detail: Snippet<[{ close: () => void }]>;
		/** Beside the list while nothing is open. */
		empty?: Snippet;
		/** Whether the detail is shown. */
		open?: boolean;
		/** Called when the way back or Back closes the detail. */
		onclose?: () => void;
		/** Names the list's region for a screen reader. */
		listLabel: string;
		/** Names the detail's region for a screen reader. */
		detailLabel: string;
		/** Beside the way back, where one pane shows at a time. */
		title?: string | Snippet;
		/** The text of the way back. */
		backLabel?: string;
		/** The detail scrolls to its top when this changes. */
		detailKey?: unknown;
		/** How wide the list is beside the detail, up to 45% of the whole. */
		listWidth?: string;
		/** Whether Back closes the detail where one pane shows at a time. */
		history?: boolean;
		/** On the root, which fills its parent's height. */
		class?: string;
	}

	let {
		list,
		detail,
		empty,
		open = $bindable(false),
		onclose,
		listLabel,
		detailLabel,
		title,
		backLabel = 'Back',
		detailKey,
		listWidth = '20rem',
		history = true,
		class: className
	}: Props = $props();

	/** A little longer than the slide in and the slide out. */
	const ARRIVED = 260;
	const LEFT = 200;
	/** How long an overlay that closes with the detail has to give the focus back. */
	const RETURNED = 1000;
	const OVERLAY =
		'[data-state="open"]:is([role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"])';

	let listPane = $state<HTMLElement>();
	let detailPane = $state<HTMLElement>();
	// Unknown on the server, where nothing depends on it.
	let single = $state(false);
	let moving = $state(false);
	let row: HTMLElement | undefined;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let frame = 0;
	let was = untrack(() => open);

	function close() {
		open = false;
		onclose?.();
	}

	// Which form the container query has chosen, so that its width is written only there.
	const form: Attachment<HTMLElement> = (node) => {
		const observer = new ResizeObserver(([entry]) => {
			if (entry.contentRect.width === 0) return;
			single = getComputedStyle(node).getPropertyValue('--split-form').trim() === 'one';
		});
		observer.observe(node);
		return () => observer.disconnect();
	};

	const remember: Attachment<HTMLElement> = (node) => {
		const keep = (event: Event) => {
			const pressed = (event.target as Element).closest<HTMLElement>(
				'a, button, [tabindex]:not([data-focus-for-now])'
			);
			if (pressed && pressed !== node && node.contains(pressed)) row = pressed;
		};
		node.addEventListener('focusin', keep);
		node.addEventListener('click', keep, true);
		return () => {
			node.removeEventListener('focusin', keep);
			node.removeEventListener('click', keep, true);
		};
	};

	/**
	 * Gives the list the focus that goes with the detail. It may be in a menu or a sheet opened from
	 * there, which gives it back only later, to a button that is leaving or has left.
	 */
	function giveBack(before: Element | null) {
		const free = before === document.body;
		if (free && !single) return;
		const held = free || !!detailPane?.contains(before);
		let until = performance.now() + RETURNED;
		const look = () => {
			if (open) return;
			// An overlay that is still open gives the focus back only once it closes, however late.
			if (document.querySelector(OVERLAY)) until = performance.now() + RETURNED;
			const active = document.activeElement;
			const lost =
				active === document.body
					? held || !before?.isConnected
					: single && !!detailPane?.contains(active);
			if (lost) (row?.isConnected ? row : listPane)?.focus({ preventScroll: true });
			if (performance.now() < until) frame = requestAnimationFrame(look);
		};
		void tick().then(look);
	}

	// Before the DOM changes: the slide needs its transition from the same update, and the focus is
	// still where it was.
	$effect.pre(() => {
		const now = open;
		if (now === was) return;
		was = now;
		untrack(() => {
			moving = true;
			clearTimeout(timer);
			timer = setTimeout(() => (moving = false), now ? ARRIVED : LEFT);
			cancelAnimationFrame(frame);
			if (!now) return giveBack(document.activeElement);
			void tick().then(() => {
				if (!single || !open || detailPane?.contains(document.activeElement)) return;
				detailPane?.focus({ preventScroll: true });
			});
		});
	});

	$effect(() => () => {
		clearTimeout(timer);
		cancelAnimationFrame(frame);
	});

	$effect(() => {
		void detailKey;
		if (detailPane) detailPane.scrollTop = 0;
	});

	const registers = $derived(history && open && single);
	$effect(() => {
		if (registers) return untrack(() => backStack.open(close));
	});
</script>

<div class={cn('@container h-full min-h-0 w-full', className)}>
	<div
		{@attach form}
		style:--split-list={listWidth}
		class="grid h-full grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-clip [--split-form:one] @min-[44rem]:grid-cols-[min(var(--split-list),45%)_minmax(0,1fr)] @min-[44rem]:[--split-form:two]"
	>
		<section
			bind:this={listPane}
			{@attach remember}
			aria-label={listLabel}
			tabindex="-1"
			class={cn(
				'relative isolate col-start-1 row-start-1 min-h-0 min-w-0 overflow-y-auto overscroll-contain outline-none @min-[44rem]:border-r @min-[44rem]:border-line',
				open && 'invisible @min-[44rem]:visible',
				open && moving && 'motion-safe:transition-[visibility] motion-safe:duration-slow'
			)}
		>
			{@render list()}
		</section>
		<section
			bind:this={detailPane}
			aria-label={detailLabel}
			tabindex="-1"
			class={cn(
				'relative z-1 col-start-1 row-start-1 min-h-0 min-w-0 scroll-pt-[2.75rem] overflow-y-auto overscroll-contain bg-canvas outline-none @min-[44rem]:col-start-2 @min-[44rem]:scroll-pt-0',
				!open && 'invisible translate-x-full @min-[44rem]:visible @min-[44rem]:translate-x-0',
				moving &&
					(open
						? 'motion-safe:transition-[translate] motion-safe:duration-slow motion-safe:ease-enter'
						: 'motion-safe:transition-[translate,visibility] motion-safe:duration-base motion-safe:ease-leave')
			)}
		>
			{#if open || (moving && single)}
				<div
					class="sticky top-0 z-10 flex h-[2.75rem] items-center gap-2 border-b border-line bg-canvas px-2 @min-[44rem]:hidden"
				>
					<Button variant="ghost" class="shrink-0 gap-1.5 px-2" onclick={close}>
						<ArrowLeftIcon size="1.25em" weight="light" />
						{backLabel}
					</Button>
					{#if title}
						<div class="min-w-0 flex-1 truncate pr-2 text-base font-semibold text-ink">
							{#if typeof title === 'string'}{title}{:else}{@render title()}{/if}
						</div>
					{/if}
				</div>
				{@render detail({ close })}
			{:else}
				{@render empty?.()}
			{/if}
		</section>
	</div>
</div>
