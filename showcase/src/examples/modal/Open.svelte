<script lang="ts">
	import { Button, Modal } from 'ky-components';

	let open = $state(true);
</script>

<Button onclick={() => (open = true)}>Open modal</Button>

<Modal
	bind:open
	trapFocus={false}
	title="Cancel the order?"
	description="The reserved funds are released straight away."
>
	<div class="mt-5 flex justify-end gap-2">
		<Button onclick={() => (open = false)}>Keep it</Button>
		<Button variant="sell" onclick={() => (open = false)}>Cancel order</Button>
	</div>
</Modal>
