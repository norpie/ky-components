<script lang="ts">
	import { IconButton } from 'ky-components';
	import { Message, MessageActions } from 'ky-components/chat';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';
	import PencilSimpleIcon from 'phosphor-svelte/lib/PencilSimpleIcon';
</script>

<div class="w-full max-w-chat">
	<Message form="document" own name="You" actionsPlace="head" {actions}>
		Which apples keep until spring?
		{#snippet facts()}09:12{/snippet}
	</Message>
	<Message form="document" name="Rosa" actionsPlace="head" {actions}>
		The late ones from the back wall. Pick them dry, wrap each in paper, and keep them off the floor
		of the shed.
		{#snippet facts()}09:30{/snippet}
	</Message>
	<Message form="document" name="Rosa" first={false} actionsPlace="head" {actions}>
		Look through the crates once a month and take out any that have gone soft, or they spoil the
		rest.
	</Message>
</div>

{#snippet actions()}
	<MessageActions>
		<IconButton size="sm" icon={CopyIcon} label="Copy" />
		<IconButton size="sm" icon={PencilSimpleIcon} label="Edit" />
	</MessageActions>
{/snippet}
