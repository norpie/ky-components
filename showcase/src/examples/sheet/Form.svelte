<script lang="ts">
	import { Button, Field, Input, Sheet } from 'ky-components';

	let open = $state(false);
	let name = $state('Steel bolts');
	const id = $props.id();
</script>

<Button onclick={() => (open = true)}>Edit item</Button>

<Sheet bind:open title="Edit item">
	<form
		{id}
		class="grid gap-3"
		onsubmit={(event) => {
			event.preventDefault();
			open = false;
		}}
	>
		<Field label="Name"><Input bind:value={name} /></Field>
		<Field label="Shelf"><Input value="B 4" /></Field>
	</form>
	{#snippet footer()}
		<Button type="submit" form={id} variant="primary" class="w-full">Save</Button>
	{/snippet}
</Sheet>
