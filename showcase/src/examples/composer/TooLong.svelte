<script lang="ts">
	import { Composer } from 'ky-components/chat';

	let draft = $state(
		'The seed swap is on Saturday at ten. Bring labelled envelopes, and say which year each was saved.'
	);
</script>

<Composer
	bind:value={draft}
	maxLength={100}
	onsend={() => (draft = '')}
	placeholder="A notice for the garden club"
	class="w-120 max-w-full"
/>
