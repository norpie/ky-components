<script lang="ts">
	import { confirm, ConfirmHost, Menu, MenuItem } from 'ky-components';

	let last = $state('nothing yet');

	async function remove() {
		const sure = await confirm({ title: 'Delete "Picnic list"?', confirmLabel: 'Delete list' });
		last = sure ? 'deleted' : 'kept';
	}
</script>

<ConfirmHost />

<Menu label="List" title="Picnic list">
	{#snippet trigger()}List{/snippet}
	<MenuItem onSelect={() => (last = 'renamed')}>Rename</MenuItem>
	<MenuItem danger onSelect={remove}>Delete list</MenuItem>
</Menu>
<p role="status" class="mt-3 text-xs text-ink-muted">Last answer: {last}.</p>
