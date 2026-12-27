<script lang="ts">
	import { Alert, Button, createForm, Field, Input } from 'ky-components';

	// What an app's API client might throw: a sentence, and the input it is about.
	class Refused extends Error {
		at: string | undefined;

		constructor(message: string, at?: string) {
			super(message);
			this.at = at;
		}
	}

	const form = createForm({
		fieldOf: (error) => (error instanceof Refused ? error.at : null),
		fields: ['name', 'quantity']
	});

	let name = $state('Pine beams');
	let quantity = $state('900');
	let saved = $state('');

	async function save() {
		await new Promise((resolve) => setTimeout(resolve, 800));
		if (name === 'Granite') throw new Refused('There is already a lot with this name.', 'name');
		if (Number(quantity) > 500) throw new Refused('The yard takes 500 at most.', 'quantity');
		if (name === 'Slate') throw new Refused('The yard is closed for slate today.');
		return `${quantity} of ${name}`;
	}

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		saved = '';
		const valid = form.check({
			name: !name.trim() && 'Name the lot.',
			quantity: !(Number(quantity) > 0) && 'Enter a number above zero.'
		});
		if (!valid) return;
		const result = await form.run(save);
		if (result.ok) saved = result.value;
	}
</script>

<form class="grid w-72 max-w-full gap-3" onsubmit={submit} novalidate>
	<Alert tone="error" message={form.message} />
	<Field label="Lot name" hint="Try Granite, or Slate" error={form.field('name')}>
		<Input bind:value={name} />
	</Field>
	<Field label="Quantity" hint="Try more than 500" error={form.field('quantity')}>
		<Input bind:value={quantity} inputmode="numeric" />
	</Field>
	<Button type="submit" variant="primary" busy={form.busy}>Add lot</Button>
	<p class="min-h-5 text-sm text-ink-muted" role="status">{saved && `Added ${saved}.`}</p>
</form>
