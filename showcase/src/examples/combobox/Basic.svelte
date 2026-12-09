<script lang="ts">
	import { Combobox, type ChoiceItem } from 'ky-components';

	const items: ChoiceItem[] = [
		{ value: 'bolts', label: 'Steel bolts', note: '312' },
		{ value: 'wire', label: 'Copper wire', note: '88' },
		{ value: 'pumps', label: 'Hydraulic pumps', note: '14' },
		{ value: 'fittings', label: 'Brass fittings', note: '0', disabled: true }
	];
	let value = $state('');
</script>

<div class="flex max-w-72 flex-col gap-3">
	<Combobox {items} bind:value label="Item" placeholder="Search items" />
	<Combobox {items} label="Disabled combobox" disabled />
	<p class="text-xs text-ink-faint">Selected: {value || '(none)'}</p>
</div>
