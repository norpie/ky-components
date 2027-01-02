<!-- @component
A price's course as a small line, for a table cell or beside a figure. A dashed line marks the
first price, so that where the line ends says up or down without its colour.
-->
<script lang="ts">
	import { cn } from '../cn.js';
	import { fractionOf } from './scale.js';

	interface Props {
		/** Oldest first, in the host's smallest unit. */
		prices: bigint[];
		/** All of the line's accessible name, such as what it shows, over how long and from what to what. */
		label: string;
		/** Added to the name when there are no prices. */
		empty?: string;
		class?: string;
	}

	let { prices, label, empty = 'No prices', class: className }: Props = $props();

	const HEIGHT = 28;
	/** Keeps the stroke inside the box. */
	const PAD = 2;

	let line = $derived.by(() => {
		if (prices.length === 0) return null;
		const first = prices[0];
		const last = prices[prices.length - 1];
		let low = first;
		let high = first;
		for (const price of prices) {
			if (price < low) low = price;
			if (price > high) high = price;
		}
		const y = (price: bigint) =>
			Math.round((HEIGHT - PAD - fractionOf(price, low, high) * (HEIGHT - 2 * PAD)) * 100) / 100;
		const drawn = prices.length === 1 ? [first, first] : prices;
		const places = drawn.map(
			(price, i) => `${Math.round((i / (drawn.length - 1)) * 12000) / 100},${y(price)}`
		);
		const tone = last > first ? 'stroke-green' : last < first ? 'stroke-red' : 'stroke-ink-muted';
		return { d: `M${places.join('L')}`, start: y(first), tone };
	});
</script>

{#if line}
	<svg
		role="img"
		aria-label={label}
		viewBox="0 0 120 28"
		preserveAspectRatio="none"
		class={cn('inline-block h-7 w-30 align-middle', className)}
		fill="none"
		stroke-linejoin="round"
	>
		<path
			d="M0,{line.start}H120"
			class="stroke-ink-faint"
			stroke-dasharray="3 3"
			vector-effect="non-scaling-stroke"
		/>
		<path d={line.d} class={line.tone} stroke-width="1.5" vector-effect="non-scaling-stroke" />
	</svg>
{:else}
	<span
		role="img"
		aria-label="{label}: {empty}"
		class={cn('inline-block h-7 w-30 text-center align-middle leading-7 text-ink-muted', className)}
	>
		–
	</span>
{/if}
