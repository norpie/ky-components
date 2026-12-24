<script lang="ts">
	import { Menu, ThemeMenuGroup } from 'ky-components';
	import { MonitorIcon, MoonIcon, SunIcon } from 'phosphor-svelte';
</script>

<Menu label="Settings menu" align="start">
	{#snippet trigger()}Settings{/snippet}
	<ThemeMenuGroup icons={{ system: MonitorIcon, dark: MoonIcon, light: SunIcon }} />
</Menu>
