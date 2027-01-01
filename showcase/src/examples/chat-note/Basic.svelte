<script lang="ts">
	import { ChatNote } from 'ky-components/chat';
	import InfoIcon from 'phosphor-svelte/lib/InfoIcon';
</script>

<div class="w-full max-w-chat">
	<ChatNote>Nothing has been said here yet.</ChatNote>
	<ChatNote icon={InfoIcon}>
		Rosa changed the meeting to the church room, since the hall is let to the dancers that week.
	</ChatNote>
	<ChatNote busy>Fetching earlier messages</ChatNote>
</div>
