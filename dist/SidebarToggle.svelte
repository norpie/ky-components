<script lang="ts">
	import SidebarSimpleIcon from 'phosphor-svelte/lib/SidebarSimpleIcon';
	import { getSidebar } from './sidebar.js';
	import SidebarItem from './SidebarItem.svelte';

	const sidebar = getSidebar();
</script>

{#if !sidebar.drawer}
	<SidebarItem
		label="Collapse"
		icon={SidebarSimpleIcon}
		aria-label={sidebar.collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
		tooltip="Expand sidebar"
		onclick={() => sidebar.toggle()}
	/>
{/if}
