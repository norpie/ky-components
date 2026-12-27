<script lang="ts">
	import { Button, createDraft, Field, Input } from 'ky-components';

	const draft = createDraft({ name: 'North depot', bays: '3' });
	let busy = $state(false);

	function save() {
		const sent = $state.snapshot(draft.value);
		busy = true;
		setTimeout(() => {
			busy = false;
			draft.commit(sent);
		}, 2000);
	}
</script>

<div class="flex w-64 flex-col gap-3">
	<Field label="Name"><Input bind:value={draft.value.name} /></Field>
	<Field label="Loading bays"><Input inputmode="numeric" bind:value={draft.value.bays} /></Field>
	<p class="text-sm text-ink-muted" role="status">
		{draft.dirty ? 'Changed since it was saved.' : 'As saved.'}
	</p>
	<div class="flex justify-end gap-2">
		<Button variant="ghost" disabled={busy || !draft.dirty} onclick={() => draft.reset()}>
			Reset
		</Button>
		<Button {busy} disabled={!draft.dirty} onclick={save}>Save</Button>
	</div>
</div>
