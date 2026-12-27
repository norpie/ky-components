<script lang="ts">
	import { AccountMenu, MenuItem } from 'ky-components';

	let open = $state(true);
</script>

<AccountMenu bind:open name="sam" align="start" sheet={false}>
	<MenuItem>Settings</MenuItem>
	<MenuItem>Sign out</MenuItem>
</AccountMenu>
