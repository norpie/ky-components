<script lang="ts">
	import { Button, ConfirmDialog } from 'ky-components';

	let open = $state(false);
	let tries = 0;

	async function restore() {
		await new Promise((resolve) => setTimeout(resolve, 800));
		if (++tries % 2 === 1) throw new Error('The server did not answer. Nothing was restored.');
	}
</script>

<Button onclick={() => (open = true)}>Restore</Button>

<ConfirmDialog
	bind:open
	variant="danger"
	title="Restore Monday's backup?"
	description="Changes made since Monday are lost."
	confirmLabel="Restore"
	onconfirm={restore}
/>
