<script lang="ts">
	import { Combobox, type ChoiceItem } from 'ky-components';

	const items: ChoiceItem[] = [
		{ value: 'bolts', label: 'Steel bolts', note: '312' },
		{ value: 'wire', label: 'Copper wire', note: '88' },
		{ value: 'pumps', label: 'Hydraulic pumps', note: '14' },
		{ value: 'fittings', label: 'Brass fittings', note: '0', disabled: true }
	];
	let value = $state('');
	let open = $state(true);
</script>

<div class="max-w-72">
	<Combobox {items} bind:value bind:open label="Item" placeholder="Search items" sheet={false} />
</div>
