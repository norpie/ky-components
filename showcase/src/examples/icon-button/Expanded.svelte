<script lang="ts">
	import { IconButton } from 'ky-components';
	import SidebarSimpleIcon from 'phosphor-svelte/lib/SidebarSimpleIcon';

	let expanded = $state(false);
</script>

<div class="flex items-center gap-3">
	<IconButton
		label={expanded ? 'Collapse' : 'Expand'}
		icon={SidebarSimpleIcon}
		aria-expanded={expanded}
		onclick={() => (expanded = !expanded)}
	/>
	<span class="text-sm text-ink-muted">aria-expanded: {expanded}</span>
</div>
