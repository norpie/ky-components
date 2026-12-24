<script lang="ts">
	import { Menu, MenuItem, MenuSeparator, ThemeMenuGroup } from 'ky-components';
</script>

<Menu label="Account menu" align="start">
	{#snippet trigger()}Account{/snippet}
	<ThemeMenuGroup />
	<MenuSeparator />
	<MenuItem>Sign out</MenuItem>
</Menu>
