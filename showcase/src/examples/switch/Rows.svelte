<script lang="ts">
	import { Switch } from 'ky-components';

	let skip = $state(true);
	let next = $state(false);
	let saving = $state(false);

	// A change that is saved at once: the switch stays where it was until the save answers.
	async function save(on: boolean) {
		saving = true;
		await new Promise((done) => setTimeout(done, 1200));
		next = on;
		saving = false;
	}

	const row = 'w-full flex-row-reverse justify-between py-3';
</script>

<div class="w-full max-w-96 divide-y divide-line">
	<Switch bind:checked={skip} label="Skip intros and credits" class={row} />
	<Switch
		bind:checked={() => next, save}
		busy={saving}
		busyText="Saving…"
		label="Play the next episode"
		description="Takes a moment to save."
		class={row}
	/>
	<Switch
		label="Email me about new releases"
		description="Add an email address first."
		disabled
		class={row}
	/>
</div>
