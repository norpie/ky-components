<script lang="ts">
	import { OrderBook, type BookLevel, type BookSide } from 'ky-components/market';

	const asks: BookLevel[] = [
		{ price: 41.6, amount: 12 },
		{ price: 41.8, amount: 30, tag: 'shop' },
		{ price: 42.0, amount: 75 },
		{ price: 42.5, amount: 140 }
	];
	const bids: BookLevel[] = [
		{ price: 41.4, amount: 20 },
		{ price: 41.2, amount: 64, tag: 'shop' },
		{ price: 41.0, amount: 90 },
		{ price: 40.5, amount: 210 }
	];
	let picked = $state('nothing');

	function onselect(side: BookSide, level: BookLevel) {
		picked = `${side} at ${level.price.toFixed(2)}`;
	}
</script>

<OrderBook
	{asks}
	{bids}
	{onselect}
	formatPrice={(price) => price.toFixed(2)}
	formatAmount={(amount) => amount.toLocaleString('en')}
	class="h-72 max-w-md"
>
	{#snippet middle()}
		<span class="font-mono text-xs text-ink-muted">Spread 0.20</span>
	{/snippet}
</OrderBook>
<p class="mt-3 text-xs text-ink-muted">Picked: {picked}</p>
