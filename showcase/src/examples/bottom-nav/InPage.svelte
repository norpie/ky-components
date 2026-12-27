<script lang="ts">
	import { Button, Field, Input, Toaster, toast } from 'ky-components';
	import { BottomNav } from 'ky-components/mobile';
	import BasketIcon from 'phosphor-svelte/lib/BasketIcon';
	import CookingPotIcon from 'phosphor-svelte/lib/CookingPotIcon';

	const places = [
		{ href: '#list', label: 'List', icon: BasketIcon },
		{ href: '#recipes', label: 'Recipes', icon: CookingPotIcon }
	];
	let current = $state('#list');

	// This site's router takes the links over, so no `hashchange` comes.
	const follow = (event: MouseEvent) => {
		const link = (event.target as Element).closest('a');
		if (link?.hash) current = link.hash;
	};
	let item = $state('');
</script>

<svelte:window onclick={follow} />

<Toaster />

<div class="flex min-h-dvh flex-col">
	<main class="mx-auto flex w-full max-w-[30rem] flex-1 flex-col gap-4 p-4">
		<h2 class="text-lg font-semibold">Shopping</h2>
		{#each ['Oat milk', 'Lemons', 'Rye bread', 'Olive oil', 'Rice', 'Onions', 'Coffee'] as name (name)}
			<p class="border-b border-line pb-3 text-sm">{name}</p>
		{/each}
		<Field label="Something else">
			<Input bind:value={item} />
		</Field>
		<Button
			variant="primary"
			class="self-start"
			onclick={() => toast.success(`${item || 'Nothing'} added`)}
		>
			Add
		</Button>
	</main>
	<BottomNav items={places.map((place) => ({ ...place, active: place.href === current }))} />
</div>
