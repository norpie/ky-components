<script lang="ts">
	import { Button, Field, Switch } from 'ky-components';

	let accepted = $state(false);
	let sent = $state('');

	function submit(event: SubmitEvent) {
		event.preventDefault();
		const data = new FormData(event.currentTarget as HTMLFormElement);
		sent = new URLSearchParams(data as unknown as Record<string, string>).toString();
	}
</script>

<form class="flex max-w-72 flex-col items-start gap-4" onsubmit={submit}>
	<Field label="Terms" required error={accepted ? null : 'You must accept to continue.'}>
		<Switch bind:checked={accepted} name="terms" label="I accept the terms" />
	</Field>
	<Switch name="newsletter" value="yes" label="Send the newsletter" />
	<div class="flex gap-2">
		<Button type="submit" variant="primary" size="sm">Submit</Button>
		<Button type="reset" size="sm">Reset</Button>
	</div>
	<p class="text-xs text-ink-muted">Sent: {sent || 'nothing yet'}</p>
</form>
