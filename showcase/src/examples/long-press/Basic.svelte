<script lang="ts">
	import { Menu, MenuItem, MenuSeparator, RowItem, RowList, Sheet } from 'ky-components';
	import { longPress } from 'ky-components/mobile';
	import {
		CopySimpleIcon,
		DotsThreeIcon,
		ShareNetworkIcon,
		StarIcon,
		TrashIcon
	} from 'phosphor-svelte';

	const recipes = [
		{ id: 'soup', name: 'Leek and potato soup', meta: ['40 minutes', 'Serves 4'] },
		{ id: 'bread', name: 'Overnight bread', meta: ['14 hours', 'One loaf'] },
		{ id: 'salad', name: 'Tomato and bean salad', meta: ['15 minutes', 'Serves 2'] }
	];
	const actions = [
		{ label: 'Add to favourites', icon: StarIcon },
		{ label: 'Make a copy', icon: CopySimpleIcon },
		{ label: 'Share', icon: ShareNetworkIcon },
		{ label: 'Delete', icon: TrashIcon, danger: true }
	];

	let held = $state(recipes[0]);
	let open = $state(false);
	let last = $state('nothing yet');

	function pick(action: string, recipe: string) {
		last = `${action}, ${recipe}`;
		open = false;
	}
</script>

<RowList class="w-full">
	{#each recipes as recipe (recipe.id)}
		<RowItem
			id="recipe-{recipe.id}"
			title={recipe.name}
			href="#recipe-{recipe.id}"
			meta={recipe.meta}
			pressable
			{@attach longPress({
				onhold: () => {
					held = recipe;
					open = true;
				}
			})}
		>
			{#snippet action()}
				<Menu variant="ghost" square label="Actions for {recipe.name}" title={recipe.name}>
					{#snippet trigger()}<DotsThreeIcon size={22} weight="bold" />{/snippet}
					{#each actions as { label, icon: Icon, danger } (label)}
						{#if danger}<MenuSeparator />{/if}
						<MenuItem {danger} onSelect={() => pick(label, recipe.name)}>
							<Icon size="1.15em" weight="light" />
							{label}
						</MenuItem>
					{/each}
				</Menu>
			{/snippet}
		</RowItem>
	{/each}
</RowList>
<p class="mt-3 text-xs text-ink-muted">Last picked: {last}.</p>

<Sheet bind:open title={held.name} class="px-0 py-1.5">
	{#each actions as { label, icon: Icon, danger } (label)}
		<button
			class={[
				'flex min-h-touch-row w-full items-center gap-3 px-5 text-left text-base hover:bg-surface-hover active:bg-surface-active',
				danger && 'mt-1.5 border-t border-line pt-1.5 text-red'
			]}
			onclick={() => pick(label, held.name)}
		>
			<Icon size="1.25em" weight="light" />
			{label}
		</button>
	{/each}
</Sheet>
