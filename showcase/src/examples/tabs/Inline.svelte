<script lang="ts">
	import { TabPanel, Tabs, type TabItem } from 'ky-components';

	const items: TabItem[] = [
		{ value: 'open', label: 'Open orders', badge: 2 },
		{ value: 'history', label: 'History' },
		{ value: 'funds', label: 'Funds' }
	];
	let value = $state('open');
</script>

<Tabs {items} bind:value label="Orders">
	<TabPanel value="open" class="pt-3 text-sm text-ink-muted">Two orders are open.</TabPanel>
	<TabPanel value="history" class="pt-3 text-sm text-ink-muted">Nothing filled yet.</TabPanel>
	<TabPanel value="funds" class="pt-3 text-sm text-ink-muted">No balances to show.</TabPanel>
</Tabs>
<p class="mt-3 text-xs text-ink-faint">Selected: {value}</p>
