<script lang="ts">
	import { Button, ConfirmDialog } from 'ky-components';

	let open = $state(false);
	let deleted = $state(false);

	async function remove() {
		await new Promise((resolve) => setTimeout(resolve, 1500));
		deleted = true;
	}
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button variant="danger" onclick={() => (open = true)}>Delete</Button>
	<span role="status" class="text-sm text-ink-muted">{deleted ? 'Deleted' : ''}</span>
</div>

<ConfirmDialog
	bind:open
	variant="danger"
	title="Delete Steel bolts?"
	description="Restoring an earlier backup brings the record back."
	confirmLabel="Delete"
	onconfirm={remove}
/>
