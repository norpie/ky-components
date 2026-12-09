<script lang="ts">
	import { TabPanel, Tabs, type TabItem } from 'ky-components';

	const items: TabItem[] = [
		{ value: 'buy', label: 'Buy' },
		{ value: 'sell', label: 'Sell' }
	];
	let value = $state('buy');
</script>

<Tabs {items} bind:value variant="split" label="Side">
	<TabPanel value="buy" class="pt-3 text-sm text-ink-muted">The buy form goes here.</TabPanel>
	<TabPanel value="sell" class="pt-3 text-sm text-ink-muted">The sell form goes here.</TabPanel>
</Tabs>
