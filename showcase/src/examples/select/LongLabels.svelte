<script lang="ts">
	import { Select } from 'ky-components';

	const items = [
		{ value: 'all', label: 'All records' },
		{
			value: 'inspections',
			label:
				'Maintenance and inspection records of the northern district warehouses, including the closed ones'
		},
		{ value: 'orders', label: 'Purchase orders' }
	];
	let value = $state('all');
</script>

<Select {items} bind:value label="Collection" class="w-40" />
