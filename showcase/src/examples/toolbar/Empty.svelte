<script lang="ts">
	import { Button, EmptyState, Toolbar } from 'ky-components';

	let search = $state('granite');
</script>

<div class="grid gap-4">
	<Toolbar bind:search searchLabel="Search items" count={search ? '0 items' : '214 items'} />

	{#if search}
		<EmptyState
			title="No items match “{search}”"
			class="items-center border-t border-line py-12 text-center"
		>
			Only items in stock are searched.
			{#snippet action()}
				<Button onclick={() => (search = '')}>Clear search</Button>
			{/snippet}
		</EmptyState>
	{/if}
</div>
