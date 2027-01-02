<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../cn.js';

	interface Props {
		/** Where the pointer is, in the coordinates of the positioned element around the tooltip. */
		x: number;
		y: number;
		/** The width of that element. The tooltip is kept inside it, unless it is too narrow for one. */
		within: number;
		/** How far over `y` the tooltip ends, in px. A finger needs more than a mouse. */
		above?: number;
		/** Puts it this many px beside `x` instead of over it, where it would cover what it describes. */
		beside?: number;
		/** Lets it grow wider, for so many rows that wrapping them would cover the chart. */
		wide?: boolean;
		children: Snippet;
		class?: string;
	}

	let {
		x,
		y,
		within,
		above = 10,
		beside,
		wide = false,
		children,
		class: className
	}: Props = $props();

	/** Between the pointer and a tooltip under it. */
	const BELOW = 16;

	let tip = $state<HTMLElement>();
	let width = $state(0);
	let height = $state(0);

	/** What can show something inside `element`, in the window. */
	function clip(element: Element) {
		let top = 0;
		let left = 0;
		let right = document.documentElement.clientWidth;
		for (let node: Element | null = element; node; node = node.parentElement) {
			if (node === document.body || node === document.documentElement) break;
			if (getComputedStyle(node).overflowY === 'visible') continue;
			const box = node.getBoundingClientRect();
			top = Math.max(top, box.top);
			left = Math.max(left, box.left);
			right = Math.min(right, box.right);
		}
		return { top, left, right };
	}

	let place = $derived.by(() => {
		const container = tip?.offsetParent;
		let least = 0;
		let most = within - width;
		let below = false;
		let widest = within;
		if (container) {
			const box = container.getBoundingClientRect();
			const room = clip(container);
			below = box.top + y - above - height < room.top;
			widest = Math.max(0, room.right - room.left);
			if (width > within) {
				least = room.left - box.left;
				most = room.right - box.left - width;
			}
		}
		// Clamped, not flipped to a side: a tooltip that jumps across the pointer is hard to follow.
		let from = x - width / 2;
		if (beside !== undefined) {
			const right = x + beside;
			from = right <= most || x < within / 2 ? right : x - beside - width;
		}
		return { left: Math.max(least, Math.min(from, most)), below, widest };
	});
</script>

<!-- Never a pointer target: it follows the pointer, and would take the hover from what opened it. -->
<div
	bind:this={tip}
	bind:offsetWidth={width}
	bind:offsetHeight={height}
	class={cn(
		'pointer-events-none absolute z-20 w-max rounded-control border border-line bg-surface-raised px-2.5 py-1.5 text-xs text-ink shadow-panel',
		!place.below && '-translate-y-full',
		className
	)}
	style:left="{place.left}px"
	style:top="{place.below ? y + BELOW : y - above}px"
	style:max-width="min({place.widest}px, clamp(var(--spacing) * 48, {within}px, var(--spacing) *
	{wide ? 90 : 60}))"
	role="presentation"
>
	{@render children()}
</div>
