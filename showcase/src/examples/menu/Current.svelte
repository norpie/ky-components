<script lang="ts">
	import { Menu, MenuItem } from 'ky-components';

	const views = ['Overview', 'Movements', 'Suppliers'];
	let view = $state('Overview');
</script>

<Menu label="View: {view}" title="View" align="start">
	{#snippet trigger()}{view}{/snippet}
	{#each views as name (name)}
		<MenuItem current={name === view} onSelect={() => (view = name)}>{name}</MenuItem>
	{/each}
</Menu>
