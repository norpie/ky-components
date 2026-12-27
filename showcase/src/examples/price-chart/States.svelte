<script lang="ts">
	import { PriceChart } from 'ky-components/market';

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;

	let retried = $state(false);
</script>

<div class="grid gap-x-8 gap-y-6 md:grid-cols-2">
	<PriceChart
		candles={[]}
		interval={3_600_000}
		state="loading"
		label="Flax, price a bundle"
		formatPrice={money}
		height={220}
	/>
	<PriceChart
		candles={[]}
		interval={3_600_000}
		state={retried ? 'loading' : 'failed'}
		failure="The prices could not be read."
		onretry={() => {
			retried = true;
			setTimeout(() => (retried = false), 1500);
		}}
		label="Salt, price a bag"
		formatPrice={money}
		height={220}
	/>
</div>
