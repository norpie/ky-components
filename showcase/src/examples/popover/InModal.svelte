<script lang="ts">
	import { Button, DialogActions, Modal, Popover } from 'ky-components';

	let editing = $state(false);
	let removing = $state(false);
</script>

<div class="flex flex-wrap gap-3">
	<Button onclick={() => (editing = true)}>Popover in a modal</Button>

	<Popover label="Item actions" align="start" keepOpen={removing}>
		{#snippet trigger(props)}
			<Button {...props}>Modal from a popover</Button>
		{/snippet}
		<div class="grid w-56 gap-3 p-4 text-sm in-data-sheet:w-auto">
			<p>Steel bolts</p>
			<Button variant="danger" size="sm" onclick={() => (removing = true)}>Remove</Button>
		</div>
	</Popover>
</div>

<Modal bind:open={editing} title="Edit the item">
	<Popover label="About units" align="start">
		{#snippet trigger(props)}
			<Button {...props} size="sm">About units</Button>
		{/snippet}
		<p class="max-w-64 p-4 text-sm in-data-sheet:max-w-none">
			Amounts are counted in single pieces.
		</p>
	</Popover>
	<DialogActions class="mt-5">
		<Button onclick={() => (editing = false)}>Close</Button>
	</DialogActions>
</Modal>

<Modal bind:open={removing} title="Remove the item?">
	<DialogActions>
		<Button onclick={() => (removing = false)}>Keep it</Button>
		<Button variant="danger-solid" onclick={() => (removing = false)}>Remove</Button>
	</DialogActions>
</Modal>
