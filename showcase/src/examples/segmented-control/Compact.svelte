<script lang="ts">
	import { SegmentedControl, type SegmentedItem } from 'ky-components';

	const items: SegmentedItem[] = [
		{ value: '1d', label: '1D' },
		{ value: '1w', label: '1W' },
		{ value: '1m', label: '1M' }
	];
	let value = $state('1w');
</script>

<SegmentedControl {items} bind:value label="Range" />
<p class="mt-3 text-xs text-ink-faint">Selected: {value}</p>
