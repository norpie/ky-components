<script lang="ts">
	import { Field, Select } from 'ky-components';

	const items = [
		{ value: 'bolts', label: 'Steel bolts' },
		{ value: 'wire', label: 'Copper wire' },
		{ value: 'fittings', label: 'Brass fittings', disabled: true }
	];
	let value = $state('wire');
</script>

<div class="max-w-72">
	<Field label="Item">
		<Select {items} bind:value placeholder="Choose an item" />
	</Field>
</div>
