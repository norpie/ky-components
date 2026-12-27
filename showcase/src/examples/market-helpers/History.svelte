<script lang="ts">
	import { SegmentedControl, Table, Td, Th } from 'ky-components';
	import {
		closes,
		prependCandles,
		refreshCandles,
		type Candle,
		type CandleHistory
	} from 'ky-components/market';

	const HOUR = 3_600_000;
	const noon = Date.UTC(2026, 2, 3, 12);

	// Timber per board, in cents.
	function candle(hour: number, open: bigint, close: bigint, volume: bigint): Candle {
		const high = (open > close ? open : close) + 6n;
		const low = (open < close ? open : close) - 4n;
		return { start: noon + hour * HOUR, open, high, low, close, volume };
	}

	const held: CandleHistory = {
		candles: [candle(0, 4120n, 4135n, 310n), candle(1, 4135n, 4128n, 190n)],
		previousClose: 4105n
	};
	const older: CandleHistory = {
		candles: [candle(-4, 4062n, 4090n, 120n), candle(-2, 4090n, 4105n, 260n)],
		previousClose: 4062n
	};
	const newest: CandleHistory = {
		candles: [candle(1, 4135n, 4151n, 240n), candle(3, 4151n, 4144n, 80n)],
		previousClose: 4135n
	};

	const prepended = prependCandles(held, older);
	const steps: Record<string, CandleHistory | null> = {
		held,
		older: prepended,
		newest: refreshCandles(prepended, newest, 500),
		// One candle fills a page of one, which starts after the last held one.
		late: refreshCandles(held, { candles: [candle(9, 4190n, 4200n, 50n)], previousClose: null }, 1)
	};

	let step = $state('held');
	let history = $derived(steps[step]);

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
	const hour = (time: number) => new Date(time).toISOString().slice(11, 16);
</script>

<SegmentedControl
	label="Step"
	bind:value={step}
	items={[
		{ value: 'held', label: 'First page' },
		{ value: 'older', label: 'Older added' },
		{ value: 'newest', label: 'Polled' },
		{ value: 'late', label: 'Polled late' }
	]}
/>

{#if history}
	<Table label="Candles held" class="mt-4">
		<thead>
			<tr>
				<Th>Hour (UTC)</Th>
				<Th align="right">Open</Th>
				<Th align="right">High</Th>
				<Th align="right">Low</Th>
				<Th align="right">Close</Th>
				<Th align="right">Boards</Th>
			</tr>
		</thead>
		<tbody>
			{#each history.candles as row (row.start)}
				<tr>
					<Td class="text-ink">{hour(row.start)}</Td>
					<Td numeric>{money(row.open)}</Td>
					<Td numeric>{money(row.high)}</Td>
					<Td numeric>{money(row.low)}</Td>
					<Td numeric>{money(row.close)}</Td>
					<Td numeric>{row.volume}</Td>
				</tr>
			{/each}
		</tbody>
	</Table>
	<p class="mt-3 text-xs text-ink-muted">
		Close before the first: <span class="font-mono tabular-nums">
			{history.previousClose === null ? 'none' : money(history.previousClose)}
		</span>
	</p>
	<p class="mt-1 text-xs wrap-anywhere text-ink-muted">
		<code>closes</code>
		from 09:00 to 15:00:
		<span class="font-mono tabular-nums">
			{closes(history, HOUR, noon - 3 * HOUR, noon + 3 * HOUR)
				.map(money)
				.join(', ')}
		</span>
	</p>
{:else}
	<p class="mt-4 text-sm text-ink">
		Candles may be missing between the two pages, so <code>refreshCandles</code>
		returns
		<code>null</code>
		and the host reads the history again from the start.
	</p>
{/if}
