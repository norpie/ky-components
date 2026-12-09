<script lang="ts">
	import { Button, Checkbox, Combobox, Field, Input, Select, Textarea } from 'ky-components';

	const categories = [
		{ value: 'tools', label: 'Tools' },
		{ value: 'parts', label: 'Parts' }
	];
	const places = [
		{ value: 'north', label: 'North depot' },
		{ value: 'harbour', label: 'Harbour store' },
		{ value: 'annex', label: 'Annex' }
	];

	let errors = $state<Record<string, string>>({});
	let sent = $state('');

	function submit(event: SubmitEvent) {
		event.preventDefault();
		const data = new FormData(event.currentTarget as HTMLFormElement);
		const found: Record<string, string> = {};
		if (!data.get('name')) found.name = 'Enter a name.';
		if (!data.get('category')) found.category = 'Choose a category.';
		if (!data.get('place')) found.place = 'Choose where it is kept.';
		if (String(data.get('notes')).length > 20) found.notes = 'Use at most 20 characters.';
		if (!data.get('checked')) found.checked = 'Confirm the count first.';
		errors = found;
		sent =
			Object.keys(found).length > 0
				? ''
				: [...data].map(([name, value]) => `${name}: ${value || '(empty)'}`).join(', ');
	}
</script>

<form novalidate onsubmit={submit} class="flex w-full max-w-80 flex-col gap-4">
	<Field label="Name" required error={errors.name}>
		<Input name="name" autocomplete="off" />
	</Field>
	<Field label="Category" required error={errors.category}>
		<Select name="category" items={categories} placeholder="Choose one" clearable />
	</Field>
	<Field label="Kept at" required error={errors.place}>
		<Combobox name="place" items={places} placeholder="Search places" clearable />
	</Field>
	<Field label="Notes" hint="At most 20 characters" error={errors.notes}>
		<Textarea name="notes" />
	</Field>
	<Field label="Count" required error={errors.checked}>
		<Checkbox name="checked" value="yes" label="I have counted the stock" />
	</Field>
	<Button type="submit" variant="primary">Save</Button>
	<p class="text-xs text-ink-muted" role="status">{sent && `Sent ${sent}`}</p>
</form>
