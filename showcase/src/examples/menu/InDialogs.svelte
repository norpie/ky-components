<script lang="ts">
	import { Button, Menu, MenuItem, Modal, Sheet } from 'ky-components';

	let modal = $state(false);
	let sheet = $state(false);
	let picked = $state('nothing yet');
</script>

{#snippet menu(place: string)}
	<Menu label="Actions in the {place}" align="start">
		{#snippet trigger()}Actions{/snippet}
		<MenuItem onSelect={() => (picked = `Rename in the ${place}`)}>Rename</MenuItem>
		<MenuItem onSelect={() => (picked = `Archive in the ${place}`)}>Archive</MenuItem>
	</Menu>
	<p class="mt-3 text-xs text-ink-muted">Last picked: {picked}.</p>
{/snippet}

<div class="flex flex-wrap gap-3">
	<Button onclick={() => (modal = true)}>Menu in a modal</Button>
	<Button onclick={() => (sheet = true)}>Menu in a sheet</Button>
</div>

<Modal bind:open={modal} title="Item">{@render menu('modal')}</Modal>
<Sheet bind:open={sheet} title="Item">{@render menu('sheet')}</Sheet>
