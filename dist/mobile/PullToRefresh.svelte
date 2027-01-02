<script lang="ts">
	import ArrowDownIcon from 'phosphor-svelte/lib/ArrowDownIcon';
	import WarningCircleIcon from 'phosphor-svelte/lib/WarningCircleIcon';
	import { untrack, type Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import { cn } from '../cn.js';
	import { scrolled, trackDrag } from '../drag.js';
	import Spinner from '../Spinner.svelte';

	interface Props {
		/**
		 * Fetches anew. The indicator stays until the promise settles. One that rejects shows as a
		 * failure and is not passed on, so tell the reader why here, as with a toast.
		 */
		refresh: () => Promise<unknown>;
		/**
		 * Whether a refresh is under way. Set it to show one that was started some other way: the end of
		 * that one is not announced, since how it went is not known here.
		 */
		refreshing?: boolean;
		/** Leaves every touch to the browser. */
		disabled?: boolean;
		/** Announced while a refresh is under way. */
		refreshingLabel?: string;
		/** Announced when a pull or `start` has refreshed. */
		doneLabel?: string;
		/** Announced when `refresh` has failed. */
		failedLabel?: string;
		/** The content that is pulled on. */
		children: Snippet;
		class?: string;
	}

	let {
		refresh,
		refreshing = $bindable(false),
		disabled = false,
		refreshingLabel = 'Refreshing',
		doneLabel = 'Up to date',
		failedLabel = "Couldn't refresh",
		children,
		class: className
	}: Props = $props();

	/** How far the disc comes down, in rem, which is also where letting go refreshes. */
	const TRAVEL = 4;
	const SHORTEST = 500;
	const SHOWN_FAILED = 1500;

	let indicator = $state<'idle' | 'busy' | 'failed'>('idle');
	let pulled = $state(0);
	let travel = $state(1);
	let dragging = $state(false);
	let said = $state('');
	let running = $state(false);

	// Whether what is shown includes a run of ours, whose outcome is known.
	let ran = false;
	let failed = false;
	let since = 0;

	const progress = $derived(Math.min(1, pulled / travel));
	const ready = $derived(progress >= 1);
	// A host may set `refreshing` back before its `refresh` has settled.
	const busy = $derived(refreshing || running);

	/**
	 * Does what letting go of a pull does, for a refresh button: call it through `bind:this`. A call
	 * during a refresh does nothing.
	 */
	export async function start(): Promise<void> {
		// Untracked, or an effect that calls this would run again at the end of the refresh.
		if (untrack(() => busy)) return;
		running = true;
		ran = true;
		failed = false;
		refreshing = true;
		try {
			await refresh();
		} catch {
			failed = true;
		}
		running = false;
		refreshing = false;
	}

	$effect(() => {
		if (busy) {
			untrack(() => {
				if (indicator !== 'busy') since = performance.now();
				indicator = 'busy';
				said = refreshingLabel;
			});
			return;
		}
		if (untrack(() => indicator) !== 'busy') return;
		const timer = setTimeout(
			() => {
				indicator = failed ? 'failed' : 'idle';
				said = !ran ? '' : failed ? failedLabel : doneLabel;
				ran = failed = false;
			},
			Math.max(0, SHORTEST - (performance.now() - since))
		);
		return () => clearTimeout(timer);
	});

	$effect(() => {
		if (indicator !== 'failed') return;
		const timer = setTimeout(() => (indicator = 'idle'), SHOWN_FAILED);
		return () => clearTimeout(timer);
	});

	const pull: Attachment<HTMLElement> = (node) => {
		const drag = trackDrag(node, {
			starts: (target) => !disabled && !scrolled(target),
			mine: (dx, dy) => dy > Math.abs(dx),
			onstart() {
				dragging = true;
				travel = TRAVEL * parseFloat(getComputedStyle(document.documentElement).fontSize);
			},
			onmove(dx, dy) {
				// A pull during a refresh is taken, so that the browser does not reload, and does nothing.
				if (!busy) pulled = Math.min(travel, Math.max(0, dy) / 2);
			},
			onend({ cancelled }) {
				dragging = false;
				if (ready && !cancelled && !disabled) void start();
				pulled = 0;
			}
		});
		return () => drag.stop();
	};

	// In rem while it stays down, since a refresh from outside has had no pull to measure.
	const down = $derived(indicator === 'idle' ? `${pulled}px` : `${TRAVEL}rem`);
	const opacity = $derived(indicator === 'idle' ? Math.min(1, (progress || 0) * 3) : 1);
</script>

<div {@attach pull} class={cn('relative', className)}>
	<!-- Out of the flow, so that a caller's gap has nothing more to space, and clipped at its top edge. -->
	<div class="pointer-events-none absolute inset-0 z-10 [clip-path:inset(0_-1rem_-6rem)]">
		<div aria-hidden="true" class="sticky top-0 h-0">
			<div
				data-pull-disc
				class={cn(
					'absolute top-[-2.5rem] left-1/2 -ml-[1.25rem] flex size-[2.5rem] items-center justify-center rounded-full border border-line bg-surface-raised text-ink shadow-panel',
					!dragging &&
						'transition-[translate,opacity] duration-base ease-enter motion-reduce:transition-opacity'
				)}
				style:translate="0 {down}"
				style:opacity
			>
				{#if indicator === 'busy'}
					<Spinner class="size-5" />
				{:else if indicator === 'failed'}
					<WarningCircleIcon size="1.25rem" weight="light" class="text-red" />
				{:else}
					<svg viewBox="0 0 40 40" class="absolute inset-0 size-full -rotate-90 text-accent-ink">
						<circle
							cx="20"
							cy="20"
							r="13"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							pathLength="100"
							stroke-dasharray="{progress * 100} 100"
							opacity={progress > 0 ? 1 : 0}
						/>
					</svg>
					<span
						class={cn(
							'flex transition-[rotate] duration-fast motion-reduce:transition-none',
							ready && 'rotate-180'
						)}
					>
						<ArrowDownIcon size="1rem" weight="light" />
					</span>
				{/if}
			</div>
		</div>
	</div>
	{@render children()}
	<span aria-live="polite" class="sr-only top-0 left-0">{said}</span>
</div>
