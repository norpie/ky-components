<script lang="ts">
	import { Button, Field, Input } from 'ky-components';

	let name = $state('Steel bolts');
	let saving = $state(false);
	let saved = $state(0);

	function save(event: SubmitEvent) {
		event.preventDefault();
		saving = true;
		setTimeout(() => {
			saving = false;
			saved++;
		}, 2000);
	}
</script>

<form class="grid max-w-72 justify-items-start gap-3" onsubmit={save}>
	<Field label="Name" class="w-full">
		<Input bind:value={name} />
	</Field>
	<Button type="submit" variant="primary" busy={saving} busyText="Saving…">Save</Button>
	<p class="text-sm text-ink-muted">Saved {saved} times</p>
</form>
