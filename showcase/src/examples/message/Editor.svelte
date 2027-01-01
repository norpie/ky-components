<script lang="ts">
	import { Button, IconButton, Textarea } from 'ky-components';
	import { Message, MessageActions } from 'ky-components/chat';
	import PencilSimpleIcon from 'phosphor-svelte/lib/PencilSimpleIcon';

	let text = $state('Rehearsal is on Thursday at seven.');
	let draft = $state('');
	let editing = $state(false);

	function edit() {
		draft = text;
		editing = true;
	}
</script>

<div class="w-full max-w-chat">
	<Message form="bubbles" own name="You" editor={editing ? field : undefined}>
		{text}
		{#snippet actions()}
			<MessageActions>
				<IconButton size="sm" icon={PencilSimpleIcon} label="Edit" onclick={edit} />
			</MessageActions>
		{/snippet}
	</Message>
</div>

{#snippet field()}
	<div class="flex flex-col gap-2">
		<Textarea bind:value={draft} aria-label="Message" class="w-full" />
		<div class="flex justify-end gap-2">
			<Button variant="ghost" onclick={() => (editing = false)}>Cancel</Button>
			<Button
				variant="primary"
				onclick={() => {
					text = draft;
					editing = false;
				}}
			>
				Save
			</Button>
		</div>
	</div>
{/snippet}
