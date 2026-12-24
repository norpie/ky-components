<script lang="ts">
	import { AccountMenu, MenuItem } from 'ky-components';
	import { MonitorIcon, MoonIcon, SunIcon, UserCircleIcon } from 'phosphor-svelte';

	const themeIcons = { system: MonitorIcon, dark: MoonIcon, light: SunIcon };
</script>

<div class="flex flex-wrap items-center gap-3">
	<AccountMenu name="sam" icon={UserCircleIcon} {themeIcons} align="start">
		<MenuItem>Sign out</MenuItem>
	</AccountMenu>
	<AccountMenu loading icon={UserCircleIcon} align="start" />
	<AccountMenu signedOutText="Sign in" align="start">
		<MenuItem>Sign in</MenuItem>
	</AccountMenu>
</div>
