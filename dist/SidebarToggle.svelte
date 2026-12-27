<script lang="ts">
	import { getSidebar } from './sidebar.js';
	import SidebarItem from './SidebarItem.svelte';
	import SidebarToggleIcon from './SidebarToggleIcon.svelte';

	const sidebar = getSidebar();
</script>

{#if !sidebar.drawer}
	<SidebarItem
		label="Collapse"
		icon={SidebarToggleIcon}
		aria-label={sidebar.collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
		tooltip="Expand sidebar"
		onclick={() => sidebar.toggle()}
	/>
{/if}
