<script lang="ts">
	import { Combobox, StatusBadge, type ChoiceItem } from 'ky-components';

	const items: ChoiceItem[] = [
		{ value: 'a', label: 'Warehouse A', note: 'open' },
		{ value: 'b', label: 'Warehouse B', note: 'full' }
	];
	let value = $state('a');
</script>

<Combobox {items} bind:value label="Warehouse" empty="No warehouse matches.">
	{#snippet row(item)}
		<span class="flex w-full items-center justify-between gap-3">
			{item.label}
			<StatusBadge tone={item.note === 'open' ? 'good' : 'warning'}>{item.note}</StatusBadge>
		</span>
	{/snippet}
</Combobox>
