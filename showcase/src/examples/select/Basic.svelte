<script lang="ts">
	import { Field, Select } from 'ky-components';

	const items = [
		{ value: 'bolts', label: 'Steel bolts' },
		{ value: 'wire', label: 'Copper wire' },
		{ value: 'fittings', label: 'Brass fittings', disabled: true }
	];
	let value = $state('');
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Field label="Item">
		<Select {items} bind:value placeholder="Choose an item" />
	</Field>
	<Select {items} label="Disabled select" disabled />
	<p class="text-xs text-ink-faint">Selected: {value || '(none)'}</p>
</div>
