<script lang="ts">
	import { Field, Select } from 'ky-components';

	const items = [
		{ value: 'bolts', label: 'Steel bolts' },
		{ value: 'wire', label: 'Copper wire' },
		{ value: 'fittings', label: 'Brass fittings', disabled: true }
	];
	let value = $state('wire');
	let open = $state(true);
</script>

<div class="max-w-72">
	<Field label="Item">
		<Select {items} bind:value bind:open placeholder="Choose an item" sheet={false} />
	</Field>
</div>
