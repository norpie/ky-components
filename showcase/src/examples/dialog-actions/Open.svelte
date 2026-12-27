<script lang="ts">
	import { Button, DialogActions, Field, Input, Modal } from 'ky-components';

	let open = $state(true);
	let name = $state('Weekly list');

	function save(event: SubmitEvent) {
		event.preventDefault();
		open = false;
	}
</script>

<Button onclick={() => (open = true)}>Rename</Button>

<Modal bind:open trapFocus={false} sheet={false} title="Rename the list">
	<form onsubmit={save}>
		<Field label="Name">
			<Input bind:value={name} autocomplete="off" />
		</Field>
		<DialogActions class="mt-5">
			<Button onclick={() => (open = false)}>Cancel</Button>
			<Button type="submit" variant="primary">Save</Button>
		</DialogActions>
	</form>
</Modal>
