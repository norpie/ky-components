<script lang="ts">
	import { Menu, MenuItem, MenuRadioGroup, MenuRadioItem, MenuSeparator } from 'ky-components';

	let density = $state('comfortable');
	let last = $state('nothing yet');
</script>

<Menu label="Account menu" align="start">
	{#snippet trigger()}Account{/snippet}
	<MenuItem onSelect={() => (last = 'Profile')}>Profile</MenuItem>
	<MenuItem href="https://example.com">Documentation</MenuItem>
	<MenuItem disabled>Billing</MenuItem>
	<MenuSeparator />
	<MenuRadioGroup bind:value={density} label="Density">
		<MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
		<MenuRadioItem value="compact">Compact</MenuRadioItem>
	</MenuRadioGroup>
</Menu>
<p class="mt-3 text-xs text-ink-faint">Density: {density}. Last picked: {last}.</p>
