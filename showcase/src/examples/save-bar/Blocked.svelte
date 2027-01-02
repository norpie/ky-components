<script lang="ts">
	import { Button, createDraft, Field, Input, SaveBar } from 'ky-components';

	const draft = createDraft({ name: 'North depot' });
	const invalid = $derived(!draft.value.name.trim());

	let before = $state<string>();

	function clear() {
		before = draft.value.name;
		draft.value.name = '';
	}

	function undo() {
		draft.value.name = before ?? draft.value.name;
		before = undefined;
	}

	function save(event: SubmitEvent) {
		event.preventDefault();
		draft.commit();
		before = undefined;
	}

	function discard() {
		draft.reset();
		before = undefined;
	}
</script>

<div class="flex flex-col gap-3">
	<form id="depot-form" onsubmit={save}>
		<Field label="Depot name" error={invalid ? 'Give the depot a name.' : null}>
			<Input bind:value={draft.value.name} />
		</Field>
	</form>
	<Button class="self-start" onclick={clear}>Clear the name</Button>
	<!-- The box holds the bar, which on a phone would otherwise be docked to the window. -->
	<div class="[contain:layout]">
		<SaveBar
			dirty={draft.dirty}
			text="Unsaved changes to the north depot's opening hours and contacts"
			shortText="Unsaved changes to the north depot"
			form="depot-form"
			disabled={invalid}
			ondiscard={discard}
		>
			{#snippet actions()}
				<Button variant="ghost" disabled={before === undefined} onclick={undo}>
					Undo clearing
				</Button>
			{/snippet}
		</SaveBar>
	</div>
</div>
