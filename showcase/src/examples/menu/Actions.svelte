<script lang="ts">
	import { Button, Input, Menu, MenuItem, MenuSeparator, Modal } from 'ky-components';
	import {
		DotsThreeIcon,
		DownloadSimpleIcon,
		PencilSimpleIcon,
		ShareNetworkIcon,
		StarIcon,
		TrashIcon
	} from 'phosphor-svelte';

	let name = $state('Picnic list');
	let editing = $state(false);
	let last = $state('nothing yet');
</script>

<div class="flex items-center gap-3">
	<span class="min-w-0">
		<span class="block font-medium wrap-anywhere">{name}</span>
		<span class="block text-sm text-ink-muted">12 items</span>
	</span>
	<Menu
		variant="ghost"
		square
		label="Actions for {name}"
		title={name}
		description="Shopping list, 12 items"
	>
		{#snippet trigger()}<DotsThreeIcon size={22} weight="bold" />{/snippet}
		<MenuItem onSelect={() => (last = 'Add to favourites')}>
			<StarIcon size="1.15em" weight="light" />
			Add to favourites
		</MenuItem>
		<MenuItem onSelect={() => (editing = true)}>
			<PencilSimpleIcon size="1.15em" weight="light" />
			Rename
		</MenuItem>
		<MenuItem onSelect={() => (last = 'Download')}>
			<DownloadSimpleIcon size="1.15em" weight="light" />
			Download
		</MenuItem>
		<MenuItem onSelect={() => (last = 'Share')}>
			<ShareNetworkIcon size="1.15em" weight="light" />
			Share
		</MenuItem>
		<MenuSeparator />
		<MenuItem danger onSelect={() => (last = 'Delete list')}>
			<TrashIcon size="1.15em" weight="light" />
			Delete list
		</MenuItem>
	</Menu>
</div>
<p class="mt-3 text-xs text-ink-muted">Last picked: {last}.</p>

<Modal bind:open={editing} title="Rename list">
	<form
		class="grid gap-3"
		onsubmit={(event) => {
			event.preventDefault();
			editing = false;
		}}
	>
		<Input aria-label="Name" bind:value={name} />
		<Button type="submit" variant="primary" class="justify-self-end">Save</Button>
	</form>
</Modal>
