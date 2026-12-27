<script lang="ts">
	import { Columns, type Column } from 'ky-components/charts';

	const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
	const columns: Column[] = months.map((month, i) => ({
		key: month,
		label: month,
		segments: [
			{ id: 'bought', label: 'Bought', value: 120 + ((i * 47) % 90) },
			{ id: 'donated', label: 'Donated', value: 40 + ((i * 29) % 60) },
			{ id: 'withdrawn', label: 'Withdrawn', value: -(60 + ((i * 71) % 110)) }
		]
	}));
</script>

<Columns
	{columns}
	label="Books added to and withdrawn from the collection"
	format={(value) => `${value}`}
	class="h-56"
/>
