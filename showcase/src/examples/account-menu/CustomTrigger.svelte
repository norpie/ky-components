<script lang="ts">
	import { AccountMenu, MenuItem } from 'ky-components';
</script>

<AccountMenu name="sam" align="start" class="size-9 justify-center rounded-full px-0">
	{#snippet trigger()}
		<span aria-hidden="true" class="font-medium">S</span>
	{/snippet}
	<MenuItem>Settings</MenuItem>
	<MenuItem>Sign out</MenuItem>
</AccountMenu>
