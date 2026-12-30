<script lang="ts">
	import { flushSync, type Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import { cubicOut } from 'svelte/easing';
	import { cn } from '../cn.js';
	import { trackDrag } from '../drag.js';
	import { motion } from '../motion.svelte.js';
	import type { SwipeAction } from './types.js';

	interface Props {
		/** A swipe far enough to the left takes the row away and runs this. */
		dismiss?: SwipeAction;
		/** One or two actions that a swipe to the left reveals. Ignored with `dismiss`. */
		actions?: SwipeAction[];
		/** Leaves every touch to the browser. */
		disabled?: boolean;
		/** The row's content. */
		children: Snippet;
		class?: string;
	}

	let { dismiss, actions, disabled = false, children, class: className }: Props = $props();

	/** The width of one action's button, in rem. */
	const ACTION = 4.5;
	/** The part of the width past which letting go dismisses. */
	const FAR = 0.4;
	const SLIDE = 120;
	const COLLAPSE = 180;
	/** How long a dismissed row is given to be removed. */
	const PATIENCE = 400;

	const tones = {
		neutral: 'bg-surface-strong text-ink',
		accent: 'bg-accent text-on-accent',
		danger: 'bg-danger text-on-danger'
	};

	const revealed = $derived(dismiss ? [] : (actions ?? []).slice(0, 2));

	/** How far the content has moved, which is never to the right. */
	let offset = $state(0);
	let open = $state(false);
	let dragging = $state(false);
	/** Whether there is anything behind the content to draw. */
	let moved = $state(false);
	let dismissed = $state(false);
	let still = $state(false);
	let past = $state(false);

	let root: HTMLElement;
	let behind = $state<HTMLElement>();
	let dismissedAt = 0;
	let rested: ReturnType<typeof setTimeout> | undefined;

	const reach = () =>
		revealed.length * ACTION * parseFloat(getComputedStyle(document.documentElement).fontSize);

	function settle(to: number) {
		offset = to;
		clearTimeout(rested);
		if (to === 0) rested = setTimeout(() => (moved = false), COLLAPSE);
	}

	function close() {
		open = false;
		settle(0);
	}

	function leave(action: SwipeAction) {
		still = motion.distance(1) === 0;
		dismissed = true;
		dismissedAt = performance.now();
		if (!still) offset = -root.offsetWidth;
		// The row has to show it is leaving before the host, which may remove it at once, hears of it:
		// a block on its way out is no longer updated.
		flushSync();
		const done = new Promise((resolve) => resolve(action.onselect()));
		const patience = new Promise((resolve) => setTimeout(resolve, PATIENCE));
		const back = () =>
			patience.then(() => {
				dismissed = false;
				close();
			});
		// A rejection stays the app's to hear of.
		void done.finally(back);
	}

	function choose(action: SwipeAction) {
		close();
		action.onselect();
	}

	/** Whether something from `target` up to the row can still scroll the way the finger goes. */
	function scrollsSideways(target: Element, dx: number): boolean {
		for (let node: Element | null = target; node && node !== root; node = node.parentElement) {
			const room = node.scrollWidth - node.clientWidth;
			if (room < 1 || !/auto|scroll/.test(getComputedStyle(node).overflowX)) continue;
			if (dx < 0 ? node.scrollLeft < room - 1 : node.scrollLeft > 0) return true;
		}
		return false;
	}

	const swipe: Attachment<HTMLElement> = (node) => {
		let target: Element = node;
		let from = 0;
		// Whether the click that follows belongs to a swipe.
		let swiped = false;

		const drag = trackDrag(node, {
			starts(touched) {
				target = touched;
				return !disabled && !dismissed && (!!dismiss || revealed.length > 0);
			},
			mine: (dx, dy) =>
				Math.abs(dx) > Math.abs(dy) && (dx < 0 || open) && !scrollsSideways(target, dx),
			onstart() {
				swiped = true;
				dragging = true;
				moved = true;
				from = open ? -reach() : 0;
				clearTimeout(rested);
			},
			onmove(dx) {
				if (disabled) return;
				let to = Math.min(0, from + dx);
				const width = reach();
				if (!dismiss && to < -width) to = -width + (to + width) / 3;
				offset = to;
				past = !!dismiss && -to > node.offsetWidth * FAR;
			},
			onend({ cancelled, vx }) {
				dragging = false;
				if (disabled) return close();
				if (dismiss) {
					const flung = vx <= -0.5 && -offset > 48;
					const far = -offset > node.offsetWidth * FAR && vx < 0.5;
					past = false;
					if (!cancelled && (flung || far)) leave(dismiss);
					else settle(0);
					return;
				}
				const width = reach();
				if (!cancelled) open = vx <= -0.3 || (vx < 0.3 && -offset > width / 2);
				settle(open ? -width : 0);
			}
		});

		const pressed = () => (swiped = false);
		const click = (event: MouseEvent) => {
			const outside = !behind?.contains(event.target as Node);
			// A click from the keyboard is not a finger's.
			if (event.detail === 0 || !(swiped || (open && outside))) return;
			event.preventDefault();
			event.stopPropagation();
			if (!swiped) close();
		};
		node.addEventListener('pointerdown', pressed, true);
		node.addEventListener('click', click, true);

		return () => {
			drag.stop();
			node.removeEventListener('pointerdown', pressed, true);
			node.removeEventListener('click', click, true);
			clearTimeout(rested);
		};
	};

	// An open row closes on a press elsewhere, which a swipe of another row begins with too, and when
	// the list it is in scrolls. A press on the row itself is the row's to answer.
	$effect(() => {
		if (!open) return;
		const press = (event: Event) => {
			if (!root.contains(event.target as Node)) close();
		};
		const scroll = (event: Event) => {
			if ((event.target as Node).contains(root)) close();
		};
		const focus = (event: FocusEvent) => {
			const to = event.target as Element;
			if (!behind?.contains(to) && to.matches(':focus-visible')) close();
		};
		addEventListener('pointerdown', press, true);
		addEventListener('scroll', scroll, { capture: true, passive: true });
		addEventListener('focusin', focus);
		return () => {
			removeEventListener('pointerdown', press, true);
			removeEventListener('scroll', scroll, true);
			removeEventListener('focusin', focus);
		};
	});

	$effect(() => {
		if (disabled) close();
	});

	/** Holds a dismissed row while it leaves, and then closes the gap. Any other removal is at once. */
	function collapse(node: HTMLElement) {
		if (!dismissed) return { duration: 0 };
		const gone = performance.now() - dismissedAt;
		if (still) return { duration: Math.max(0, COLLAPSE - gone) };
		const height = node.offsetHeight;
		return {
			delay: Math.max(0, SLIDE - gone),
			duration: COLLAPSE,
			easing: cubicOut,
			css: (t: number) =>
				`height: ${t * height}px; min-height: 0; padding-block: 0; margin-block: 0; border-block-width: 0`
		};
	}

	const motionClass = $derived(
		dragging
			? ''
			: cn(
					'motion-reduce:transition-none',
					dismissed ? 'duration-fast ease-leave' : 'duration-base ease-enter'
				)
	);
</script>

<div
	bind:this={root}
	{@attach swipe}
	out:collapse
	class={cn(
		'relative',
		// Only then, or it would cut off the focus ring of a link that fills the row.
		(moved || dismissed) && 'overflow-clip',
		dismissed && still && 'opacity-0 transition-opacity duration-base',
		className
	)}
>
	<div
		class={cn(
			revealed.length > 0 && 'min-h-touch',
			!dragging && 'transition-[translate]',
			motionClass
		)}
		style:translate={offset ? `${offset}px` : undefined}
	>
		{@render children()}
	</div>
	{#if moved && (dismiss || revealed.length > 0)}
		<div
			bind:this={behind}
			inert={dismiss ? undefined : !open}
			class={cn(
				'absolute inset-y-0 right-0 flex overflow-clip',
				dismiss && tones[dismiss.tone ?? 'neutral'],
				!dragging && 'transition-[width]',
				motionClass
			)}
			style:width="{-offset}px"
		>
			{#if dismiss}
				{@const Icon = dismiss.icon}
				<div
					class="absolute top-1/2 right-[1.25rem] flex -translate-y-1/2 flex-col items-center gap-1"
				>
					<span
						class={cn(
							'transition-[scale] duration-fast motion-reduce:transition-none',
							past && 'motion-safe:scale-115'
						)}
					>
						<Icon size="1.25rem" weight="light" />
					</span>
					<span class="text-xs whitespace-nowrap">{dismiss.label}</span>
				</div>
			{:else}
				{#each revealed as action, index (index)}
					{@const Icon = action.icon}
					<button
						type="button"
						class={cn(
							'flex min-w-0 shrink-0 grow basis-[4.5rem] flex-col items-center justify-center gap-1 -outline-offset-2',
							tones[action.tone ?? 'neutral'],
							(action.tone ?? 'neutral') === 'neutral'
								? 'active:bg-surface-active'
								: 'focus-visible:outline-current active:brightness-90'
						)}
						onclick={() => choose(action)}
					>
						<Icon size="1.25rem" weight="light" />
						<span class="max-w-full truncate px-1 text-xs">{action.label}</span>
					</button>
				{/each}
			{/if}
		</div>
	{/if}
</div>
