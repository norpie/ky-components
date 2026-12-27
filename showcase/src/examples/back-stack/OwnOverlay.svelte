<script lang="ts">
	import { backStack, Button, Panel } from 'ky-components';

	let open = $state(false);

	$effect(() => {
		if (open) return backStack.open(() => (open = false));
	});
</script>

<div class="grid justify-items-center gap-3">
	<Button onclick={() => (open = !open)}>{open ? 'Close filters' : 'Show filters'}</Button>
	{#if open}
		<Panel title="Filters">
			<p class="text-sm text-ink-muted">Back closes this panel and stays on the page.</p>
		</Panel>
	{/if}
</div>
