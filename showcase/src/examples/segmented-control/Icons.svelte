<script lang="ts">
	import { SegmentedControl, type SegmentedItem } from 'ky-components';
	import { ChartBarIcon, ChartLineIcon, TableIcon } from 'phosphor-svelte';

	const items: SegmentedItem[] = [
		{ value: 'line', label: 'Line', icon: ChartLineIcon },
		{ value: 'bars', label: 'Bars', icon: ChartBarIcon },
		{ value: 'table', label: 'Table', icon: TableIcon }
	];
	let value = $state('line');
</script>

<SegmentedControl {items} bind:value label="View" />
