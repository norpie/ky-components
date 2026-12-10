<script lang="ts">
	import { Button, Input, Select } from 'ky-components';

	const items = [
		{ value: 'bolts', label: 'Bolts' },
		{ value: 'wire', label: 'Wire' }
	];
	let item = $state('bolts');
</script>

<div class="flex max-w-96 gap-2">
	<Input aria-label="Amount" placeholder="Amount" class="min-w-0 flex-1" />
	<Select {items} bind:value={item} label="Item" />
	<Button>Add</Button>
</div>
