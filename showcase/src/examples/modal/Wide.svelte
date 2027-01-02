<script lang="ts">
	import { Button, DialogActions, Modal } from 'ky-components';

	let open = $state(false);

	const changes = [
		{ field: 'Meeting place', before: 'The north gate', after: 'The boathouse, by the lake' },
		{ field: 'Bring', before: 'Plates and cups', after: 'Plates, cups and a blanket' }
	];
</script>

<Button onclick={() => (open = true)}>Compare versions</Button>

<Modal bind:open size="lg" title="Save over the newer version?">
	<div class="grid gap-4">
		{#each changes as { field, before, after } (field)}
			<section aria-label={field} class="grid gap-2 md:grid-cols-2">
				<h3 class="text-sm font-medium md:col-span-2">{field}</h3>
				<p class="rounded-control border border-line p-2.5 text-sm text-ink-muted">{before}</p>
				<p class="rounded-control border border-line p-2.5 text-sm">{after}</p>
			</section>
		{/each}
	</div>
	{#snippet footer()}
		<DialogActions>
			<Button onclick={() => (open = false)}>Cancel</Button>
			<Button variant="primary" onclick={() => (open = false)}>Save over</Button>
		</DialogActions>
	{/snippet}
</Modal>
