<script lang="ts">
	import { Columns, type Column } from 'ky-components/charts';

	const columns: Column[] = Array.from({ length: 48 }, (_, i) => {
		const month = new Date(Date.UTC(2023, i, 1));
		return {
			key: month.toISOString().slice(0, 7),
			label: month.toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
			tick: i % 12 === 0 ? `${month.getUTCFullYear()}` : '',
			segments: [{ id: 'members', label: 'New members', value: 40 + ((i * 17) % 31) + i }]
		};
	});
</script>

<Columns {columns} label="New library members per month" format={(value) => `${value}`} />
