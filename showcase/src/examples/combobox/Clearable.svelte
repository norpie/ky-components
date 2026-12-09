<script lang="ts">
	import { Combobox, Field, type ChoiceItem } from 'ky-components';

	const items: ChoiceItem[] = [
		{ value: 'bolts', label: 'Steel bolts' },
		{ value: 'wire', label: 'Copper wire' },
		{ value: 'pumps', label: 'Hydraulic pumps' }
	];
	let value = $state('wire');
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Field label="Item" error={value === '' ? 'Choose an item.' : null}>
		<Combobox {items} bind:value clearable placeholder="Search items" />
	</Field>
	<p class="text-xs text-ink-muted">Selected: {value || '(none)'}</p>
</div>
