<script lang="ts">
	import { Button, Field, IconButton, Input, Popover } from 'ky-components';
	import { InfoIcon } from 'phosphor-svelte';

	let renaming = $state(false);
	let name = $state('Steel bolts');

	function rename(event: SubmitEvent) {
		event.preventDefault();
		renaming = false;
	}
</script>

<div class="flex items-center gap-3">
	<Popover label="About this list" align="start">
		{#snippet trigger(props)}
			<IconButton {...props} label="About this list" icon={InfoIcon} />
		{/snippet}
		<p class="max-w-64 p-4 text-sm in-data-sheet:max-w-none">
			Items are listed with the newest first.
		</p>
	</Popover>
	<Popover bind:open={renaming} label="Rename" align="start">
		{#snippet trigger(props)}
			<Button {...props}>Rename {name}</Button>
		{/snippet}
		<form class="grid w-64 justify-items-end gap-3 p-4 in-data-sheet:w-auto" onsubmit={rename}>
			<Field label="Name" class="w-full">
				<Input bind:value={name} />
			</Field>
			<Button type="submit" variant="primary" size="sm">Done</Button>
		</form>
	</Popover>
</div>
