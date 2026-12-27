<script lang="ts">
	import { Button, DialogActions, Modal } from 'ky-components';

	let open = $state(true);
</script>

<Button onclick={() => (open = true)}>Open modal</Button>

<Modal
	bind:open
	trapFocus={false}
	sheet={false}
	title="Cancel the order?"
	description="The reserved funds are released straight away."
>
	<DialogActions>
		<Button onclick={() => (open = false)}>Keep it</Button>
		<Button variant="sell" onclick={() => (open = false)}>Cancel order</Button>
	</DialogActions>
</Modal>
