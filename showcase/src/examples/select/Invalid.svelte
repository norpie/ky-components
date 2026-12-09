<script lang="ts">
	import { Field, Select } from 'ky-components';

	const items = [
		{ value: 'bolts', label: 'Steel bolts' },
		{ value: 'wire', label: 'Copper wire' }
	];
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Field label="Item" required error="Choose an item.">
		<Select {items} placeholder="Choose an item" />
	</Field>
	<Field label="Clearable item" error="This item is no longer sold.">
		<Select {items} value="wire" clearable />
	</Field>
	<Select {items} label="Invalid by attribute" aria-invalid="true" />
</div>
