<script lang="ts">
	import { EmptyResults, Toolbar } from 'ky-components';

	let search = $state('granite');
</script>

<div class="grid gap-4">
	<Toolbar bind:search searchLabel="Search items" count={search ? '0 items' : '214 items'} />

	{#if search}
		<EmptyResults
			what="items"
			query={search}
			narrowed="Only items in stock are searched."
			onclearquery={() => (search = '')}
			class="border-t border-line py-12"
		/>
	{/if}
</div>
