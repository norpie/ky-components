<script lang="ts">
	import { Modal, RowItem, RowList, TextAction } from 'ky-components';

	const items = [
		{ name: 'Pine planks', meta: '1,284 trades' },
		{ name: 'Glazed brick', meta: '967 trades' },
		{ name: 'Linen cloth', meta: '731 trades' }
	];

	let open = $state(false);
	let shown = $state('');

	function show(name: string) {
		shown = name;
		open = true;
	}
</script>

{#snippet remove()}<TextAction>Remove</TextAction>{/snippet}

<RowList bleed aria-label="Items">
	{#each items as item, at (item.name)}
		<RowItem
			title={item.name}
			meta={[item.meta]}
			onopen={() => show(item.name)}
			action={at === 2 ? remove : undefined}
		/>
	{/each}
</RowList>

<Modal bind:open title={shown} size="sm">
	<p class="text-sm text-ink-muted">What there is to know about {shown.toLowerCase()}.</p>
</Modal>
