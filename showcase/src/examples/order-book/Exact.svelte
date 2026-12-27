<script lang="ts">
	import { OrderBook, type BookLevel } from 'ky-components/market';

	const SCALE = 10;
	const UNIT = 10n ** BigInt(SCALE);

	/** Writes a bigint at scale 10 as a decimal string, never passing through `Number`. */
	function format(value: bigint, digits = 2): string {
		const negative = value < 0n;
		const abs = negative ? -value : value;
		const whole = abs / UNIT;
		const fraction = (abs % UNIT).toString().padStart(SCALE, '0').slice(0, digits);
		const grouped = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
		return `${negative ? '-' : ''}${grouped}${digits > 0 ? `.${fraction}` : ''}`;
	}

	const base = 1_000_000n * UNIT;
	const asks: BookLevel<bigint>[] = [
		{ price: base + 2_500_000_000n, amount: 2n ** 53n + 1n },
		{ price: base + 5_000_000_000n, amount: 1n },
		{ price: base + 7_500_000_000n, amount: 1n }
	];
	const bids: BookLevel<bigint>[] = [
		{ price: base - 2_500_000_000n, amount: 2n ** 53n + 1n },
		{ price: base - 5_000_000_000n, amount: 1n },
		{ price: base - 7_500_000_000n, amount: 1n }
	];

	const exact = asks.reduce((sum, level) => sum + level.amount, 0n);
	const lossy = asks.reduce((sum, level) => sum + Number(level.amount), 0);
</script>

<OrderBook
	{asks}
	{bids}
	formatPrice={(price) => format(price, 4)}
	formatAmount={(amount) => amount.toString()}
	class="h-72 max-w-xl"
>
	{#snippet middle()}
		<span class="font-mono text-xs text-ink-muted">Spread {format(5_000_000_000n, 2)}</span>
	{/snippet}
</OrderBook>
<p class="mt-3 font-mono text-xs text-ink-muted">
	Ask total, exact: {exact}
	<br />
	Ask total, summed as Number: {lossy}
</p>
