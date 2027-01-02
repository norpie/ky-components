<script lang="ts">
	import { Button, DialogActions, Field, Input, Modal, Textarea } from 'ky-components';

	let open = $state(false);
	let tall = $state(false);
	let name = $state('Picnic list');
	let saved = $state('nothing yet');

	const id = $props.id();

	function save(event: SubmitEvent) {
		event.preventDefault();
		saved = name;
		open = false;
	}
</script>

<div class="flex flex-wrap gap-3">
	<Button
		onclick={() => {
			tall = false;
			open = true;
		}}
	>
		Edit list
	</Button>
	<Button
		onclick={() => {
			tall = true;
			open = true;
		}}
	>
		Edit everything
	</Button>
</div>
<p role="status" class="mt-3 text-xs text-ink-muted">Last saved: {saved}.</p>

<Modal bind:open dismissible={false} title="Edit list">
	<form id="{id}-form" class="grid gap-4" onsubmit={save}>
		<Field label="Name">
			<Input bind:value={name} autocomplete="off" />
		</Field>
		<Field label="Description">
			<Textarea rows={3} />
		</Field>
		{#if tall}
			{#each ['Shop', 'Day', 'Budget', 'Guests', 'Place', 'Notes'] as label (label)}
				<Field {label}>
					<Input autocomplete="off" />
				</Field>
			{/each}
		{/if}
	</form>
	{#snippet footer()}
		<DialogActions>
			<Button variant="ghost" onclick={() => (open = false)}>Cancel</Button>
			<Button type="submit" form="{id}-form" variant="primary">Save</Button>
		</DialogActions>
	{/snippet}
</Modal>
