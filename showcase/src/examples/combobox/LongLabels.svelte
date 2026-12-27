<script lang="ts">
	import { Combobox, type ChoiceItem } from 'ky-components';

	const items: ChoiceItem[] = [
		{ value: 'all', label: 'All records', note: '412' },
		{
			value: 'inspections',
			label: 'Maintenance and inspection records of the northern district',
			note: '88'
		},
		{ value: 'orders', label: 'Purchase orders', note: '14' }
	];
	let value = $state('');
	let open = $state(true);
</script>

<div class="max-w-72">
	<Combobox
		{items}
		bind:value
		bind:open
		label="Collection"
		placeholder="Search collections"
		sheet={false}
	/>
</div>
