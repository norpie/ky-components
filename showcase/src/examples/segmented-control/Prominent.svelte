<script lang="ts">
	import { SegmentedControl, type SegmentedItem } from 'ky-components';

	const items: SegmentedItem[] = [
		{ value: 'buy', label: 'Buy', tone: 'buy' },
		{ value: 'sell', label: 'Sell', tone: 'sell' }
	];
	let value = $state('buy');
</script>

<SegmentedControl {items} bind:value size="prominent" label="Side" class="w-72" />
