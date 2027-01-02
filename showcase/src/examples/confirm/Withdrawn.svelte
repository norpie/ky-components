<script lang="ts">
	import { Button, confirm, ConfirmHost } from 'ky-components';

	let last = $state('nothing yet');

	async function remove() {
		// Stands in for a message that someone else deletes three seconds later.
		const gone = new AbortController();
		const timer = setTimeout(() => gone.abort(), 3000);
		const sure = await confirm({
			title: 'Delete the message?',
			description: 'It is deleted elsewhere in three seconds, and the question goes with it.',
			confirmLabel: 'Delete message',
			signal: gone.signal
		});
		clearTimeout(timer);
		last = gone.signal.aborted ? 'withdrawn' : sure ? 'deleted' : 'kept';
	}
</script>

<ConfirmHost />

<Button variant="danger" onclick={remove}>Delete message</Button>
<p role="status" class="mt-3 text-xs text-ink-muted">Last answer: {last}.</p>
