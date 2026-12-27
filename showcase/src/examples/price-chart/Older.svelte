<script lang="ts">
	import { PriceChart, prependCandles, type CandleHistory } from 'ky-components/market';

	// Wheat: prices in cents a sack. The pages stand in for a host's requests.
	const HOUR = 3_600_000;
	const END = Date.UTC(2026, 2, 1);
	const PAGE = 60;
	const PAGES = 5;
	const price = (hour: number) => BigInt(860 + Math.round(30 * Math.sin(hour / 17) + (hour % 7)));

	/** Page 0 is the newest. */
	function page(back: number): CandleHistory {
		const from = -(back + 1) * PAGE;
		const candles = Array.from({ length: PAGE }, (_, i) => {
			const open = price(from + i);
			const close = price(from + i + 1);
			return {
				start: END + (from + i) * HOUR,
				open,
				high: (open > close ? open : close) + 3n,
				low: (open < close ? open : close) - 3n,
				close,
				volume: BigInt(20 + ((i * 37) % 90))
			};
		});
		return { candles, previousClose: back === PAGES - 1 ? null : price(from) };
	}

	let history = $state.raw(page(0));
	let older = $state<'more' | 'loading' | 'failed' | 'end'>('more');
	let pages = 1;
	let failed = false;
	let timer: ReturnType<typeof setTimeout> | undefined;

	function load() {
		older = 'loading';
		timer = setTimeout(() => {
			// The second request fails once, to show the retry.
			if (pages === 2 && !failed) {
				failed = true;
				older = 'failed';
				return;
			}
			history = prependCandles(history, page(pages));
			pages += 1;
			older = pages === PAGES ? 'end' : 'more';
		}, 900);
	}

	$effect(() => () => clearTimeout(timer));

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
</script>

<PriceChart
	candles={history.candles}
	previousClose={history.previousClose}
	interval={HOUR}
	label="Wheat, price a sack"
	formatPrice={money}
	formatVolume={(volume) => String(volume)}
	{older}
	onolder={load}
/>
