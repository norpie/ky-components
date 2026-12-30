<script lang="ts">
	import { Pager, SegmentedControl, TextAction } from 'ky-components';

	const limit = 11;
	const totals = [
		{ value: '214', label: '214 rows' },
		{ value: '20', label: '20 rows' },
		{ value: '8', label: '8 rows' },
		{ value: '', label: 'Not known' }
	];
	let rows = $state('214');
	const total = $derived(rows === '' ? null : Number(rows));
	let offset = $state(0);
</script>

<div class="flex flex-col gap-3">
	<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
		<SegmentedControl items={totals} bind:value={rows} label="Rows in all" />
		<TextAction onclick={() => (offset = 990)}>Ask for row 991</TextAction>
	</div>
	<Pager {offset} {limit} {total} onpage={(next) => (offset = next)} />
</div>
