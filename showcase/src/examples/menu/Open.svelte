<script lang="ts">
	import { Menu, MenuItem, MenuRadioGroup, MenuRadioItem, MenuSeparator } from 'ky-components';

	let open = $state(true);
	let density = $state('comfortable');
</script>

<Menu bind:open label="Account menu" align="start" sheet={false}>
	{#snippet trigger()}Account{/snippet}
	<MenuItem>Profile</MenuItem>
	<MenuItem href="https://example.com">Documentation</MenuItem>
	<MenuItem disabled>Billing</MenuItem>
	<MenuSeparator />
	<MenuRadioGroup bind:value={density} label="Density">
		<MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
		<MenuRadioItem value="compact">Compact</MenuRadioItem>
	</MenuRadioGroup>
</Menu>
