<script lang="ts">
	import { IconButton, Popover } from 'ky-components';
	import { BellIcon } from 'phosphor-svelte';

	let open = $state(true);
</script>

<div class="flex justify-end">
	<Popover bind:open label="Alerts" trapFocus={false}>
		{#snippet trigger(props)}
			<IconButton {...props} label="Alerts" icon={BellIcon} count={3} countLabel="unread" />
		{/snippet}
		<div class="grid w-64 gap-2 p-4 text-sm">
			<p class="font-medium">3 unread alerts</p>
			<p class="text-ink-muted">Steel bolts are running low.</p>
			<p class="text-ink-muted">An order for copper wire was filled.</p>
			<p class="text-ink-muted">sam left a comment.</p>
		</div>
	</Popover>
</div>
