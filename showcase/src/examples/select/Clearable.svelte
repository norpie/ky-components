<script lang="ts">
	import { Field, Select } from 'ky-components';

	const items = [
		{ value: 'bolts', label: 'Steel bolts' },
		{ value: 'wire', label: 'Copper wire' },
		{ value: 'fittings', label: 'Brass fittings' }
	];
	let value = $state('wire');
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Field label="Item">
		<Select {items} bind:value clearable placeholder="Optional" />
	</Field>
	<Select {items} value="bolts" clearable clearLabel="Remove" label="Item, labelled" />
	<p class="text-xs text-ink-muted">Selected: {value || '(none)'}</p>
</div>
