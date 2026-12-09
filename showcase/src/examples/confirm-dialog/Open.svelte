<script lang="ts">
	import { Button, ConfirmDialog } from 'ky-components';

	let open = $state(true);
</script>

<Button onclick={() => (open = true)}>Delete</Button>

<ConfirmDialog
	bind:open
	trapFocus={false}
	variant="danger"
	title="Delete Steel bolts?"
	description="Restoring an earlier backup brings the record back."
	confirmLabel="Delete"
	onconfirm={() => {}}
/>
