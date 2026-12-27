<script lang="ts">
	import {
		Button,
		Combobox,
		DialogActions,
		Field,
		Modal,
		Select,
		type ChoiceItem
	} from 'ky-components';

	const shops = [
		{ value: 'bakery', label: 'Bakery' },
		{ value: 'grocer', label: 'Grocer' },
		{ value: 'market', label: 'Market stall' }
	];
	const items: ChoiceItem[] = [
		'Apples',
		'Bread',
		'Butter',
		'Carrots',
		'Coffee',
		'Eggs',
		'Flour',
		'Milk',
		'Onions',
		'Rice',
		'Tea',
		'Tomatoes'
	].map((label) => ({ value: label.toLowerCase(), label }));

	let open = $state(false);
	let shop = $state('');
	let item = $state('');
	let tried = $state(false);
	let added = $state('nothing yet');

	const id = $props.id();

	function add(event: SubmitEvent) {
		event.preventDefault();
		tried = true;
		if (!shop || !item) return;
		added = `${item} from the ${shop}`;
		open = false;
	}
</script>

<Button onclick={() => (open = true)}>Add to the list</Button>
<p role="status" class="mt-3 text-xs text-ink-muted">Added: {added}.</p>

<Modal bind:open title="Add to the list">
	<form id="{id}-form" class="grid gap-4" novalidate onsubmit={add} onreset={() => (tried = false)}>
		<Field label="Shop" error={tried && !shop ? 'Choose a shop.' : null}>
			<Select items={shops} bind:value={shop} name="shop" placeholder="Choose a shop" />
		</Field>
		<Field label="Item" error={tried && !item ? 'Choose an item.' : null}>
			<Combobox {items} bind:value={item} name="item" clearable placeholder="Search items" />
		</Field>
	</form>
	{#snippet footer()}
		<DialogActions>
			<Button type="reset" form="{id}-form" variant="ghost">Reset</Button>
			<Button type="submit" form="{id}-form" variant="primary">Add</Button>
		</DialogActions>
	{/snippet}
</Modal>
