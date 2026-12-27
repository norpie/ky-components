<script lang="ts">
	import { Menu, ThemeMenuGroup } from 'ky-components';

	let open = $state(true);
</script>

<Menu bind:open label="Settings menu" align="start" sheet={false}>
	{#snippet trigger()}Settings{/snippet}
	<ThemeMenuGroup />
</Menu>
