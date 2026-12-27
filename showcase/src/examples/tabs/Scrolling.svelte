<script lang="ts">
	import { Button, TabPanel, Tabs, type TabItem } from 'ky-components';

	const items: TabItem[] = [
		{ value: 'vegetables', label: 'Vegetables', badge: 4 },
		{ value: 'fruit', label: 'Fruit' },
		{ value: 'bakery', label: 'Bread and bakery' },
		{ value: 'dairy', label: 'Milk, eggs and cheese' },
		{ value: 'cupboard', label: 'Store cupboard' },
		{ value: 'cleaning', label: 'Cleaning' },
		{ value: 'garden', label: 'Garden' }
	];
	let value = $state('vegetables');
</script>

<Tabs {items} bind:value label="Aisles" class="max-w-96">
	{#each items as item (item.value)}
		<TabPanel value={item.value} class="pt-3 text-sm text-ink-muted">
			What to get from: {item.label}.
		</TabPanel>
	{/each}
</Tabs>
<Button class="mt-3" onclick={() => (value = 'garden')}>Go to the last aisle</Button>
