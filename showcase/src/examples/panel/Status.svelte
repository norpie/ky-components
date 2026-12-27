<script lang="ts">
	import { Button, Panel } from 'ky-components';
	import { EnvelopeIcon } from 'phosphor-svelte';

	let busy = $state(false);
	let message = $state('Connected. Last test passed today.');

	function test() {
		busy = true;
		message = 'Sending a test message…';
		setTimeout(() => {
			busy = false;
			message = 'Connected. The test message arrived.';
		}, 1500);
	}
</script>

<Panel title="Mail server" description="smtp.example.com, port 587" as="h3">
	{#snippet leading()}
		<span class="flex size-9 items-center justify-center rounded-control border border-line">
			<EnvelopeIcon size={20} weight="light" />
		</span>
	{/snippet}
	<p class="text-sm text-ink-muted">Invitations and password resets are sent through it.</p>
	{#snippet status()}{message}{/snippet}
	{#snippet footer()}
		<Button variant="ghost">Remove</Button>
		<Button {busy} onclick={test}>Send a test</Button>
	{/snippet}
</Panel>
