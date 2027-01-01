<script lang="ts">
	import { Composer } from 'ky-components/chat';

	let draft = $state('');
	let sent = $state(['Rehearsal moves to the small hall this week.']);

	function send(text: string) {
		sent.push(text.trim());
		draft = '';
	}
</script>

<div class="w-120 max-w-full">
	<ul class="mb-3 grid gap-2 text-sm">
		{#each sent as line, i (i)}
			<li class="wrap-break-word whitespace-pre-wrap">{line}</li>
		{/each}
	</ul>
	<Composer
		bind:value={draft}
		onsend={send}
		placeholder="Write to the choir"
		hint="Enter sends, Shift+Enter starts a new line"
	/>
</div>
