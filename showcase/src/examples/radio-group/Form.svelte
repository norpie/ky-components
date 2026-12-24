<script lang="ts">
	import { Button, Radio, RadioGroup } from 'ky-components';

	let sent = $state('');

	function submit(event: SubmitEvent) {
		event.preventDefault();
		const data = new FormData(event.currentTarget as HTMLFormElement);
		sent = [...data].map(([name, value]) => `${name}: ${value}`).join(', ') || 'nothing';
	}
</script>

<form onsubmit={submit} onreset={() => (sent = '')} class="flex flex-col gap-4">
	<RadioGroup name="speed" label="Speed" required>
		<Radio value="normal" label="Normal" />
		<Radio value="fast" label="Fast" />
	</RadioGroup>
	<div class="flex gap-2">
		<Button type="submit" variant="primary">Submit</Button>
		<Button type="reset">Reset</Button>
	</div>
	<p class="text-xs text-ink-muted" role="status">{sent && `Sent ${sent}`}</p>
</form>
