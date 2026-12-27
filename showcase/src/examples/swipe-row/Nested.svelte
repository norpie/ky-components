<script lang="ts">
	import { Button, IconButton, Sheet } from 'ky-components';
	import { PullToRefresh, SwipeRow } from 'ky-components/mobile';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';

	const tags = ['Vegetarian', 'Under 30 minutes', 'Freezes well', 'One pot', 'For a crowd', 'Cold'];
	const seasons = ['Spring', 'Summer', 'Autumn', 'Winter', 'All year round', 'Holidays'];

	const all = ['Lentil stew', 'Flatbread', 'Plum crumble', 'Fennel salad', 'Barley risotto'];
	let recipes = $state([...all]);
	let later = $state(['Onion tart', 'Pea soup', 'Poached pears']);
	let refreshed = $state(0);
	let open = $state(false);

	const drop = (list: string[], name: string) => list.filter((other) => other !== name);

	async function refresh() {
		await new Promise((resolve) => setTimeout(resolve, 900));
		recipes = [...all];
		refreshed++;
	}
</script>

{#snippet row(name: string, remove: () => void)}
	<SwipeRow dismiss={{ label: 'Done', icon: CheckIcon, tone: 'accent', onselect: remove }}>
		<div class="flex items-center gap-3 py-2.5 pr-2 pl-4">
			<span class="min-w-0 flex-1 font-medium wrap-anywhere">{name}</span>
			<IconButton icon={XIcon} label="Remove {name}" onclick={remove} />
		</div>
	</SwipeRow>
{/snippet}

<div class="mx-auto w-full max-w-[30rem]">
	<PullToRefresh {refresh}>
		<div class="flex items-center justify-between gap-3 p-4">
			<div>
				<h2 class="text-lg font-semibold">Cooking this week</h2>
				<p class="text-sm text-ink-muted">Refreshed {refreshed} times</p>
			</div>
			<Button onclick={() => (open = true)}>For later</Button>
		</div>
		<ul class="divide-y divide-line border-y border-line">
			{#each recipes as name, index (name)}
				<li>
					{#if index === 1}
						<SwipeRow
							dismiss={{
								label: 'Done',
								icon: CheckIcon,
								tone: 'accent',
								onselect: () => (recipes = drop(recipes, name))
							}}
						>
							<div class="py-2.5 pl-4">
								<span class="font-medium">{name}</span>
								<div data-tags class="mt-1.5 flex gap-2 overflow-x-auto pr-4 pb-1">
									{#each tags as tag (tag)}
										<span class="shrink-0 rounded-full border border-line px-3 py-1 text-sm">
											{tag}
										</span>
									{/each}
								</div>
							</div>
						</SwipeRow>
					{:else}
						{@render row(name, () => (recipes = drop(recipes, name)))}
					{/if}
				</li>
				{#if index === 2}
					<li data-seasons class="flex gap-2 overflow-x-auto bg-chrome px-4 py-3">
						{#each seasons as season (season)}
							<span class="shrink-0 rounded-full border border-line px-3 py-1 text-sm">
								{season}
							</span>
						{/each}
					</li>
				{/if}
			{/each}
		</ul>
		<p class="p-4 text-sm text-ink-muted">Pull down to bring back what was done.</p>
	</PullToRefresh>
</div>

<Sheet bind:open title="For later" class="px-0 py-1">
	<ul class="divide-y divide-line">
		{#each later as name (name)}
			<li>{@render row(name, () => (later = drop(later, name)))}</li>
		{:else}
			<li class="px-4 py-3 text-sm text-ink-muted">Nothing saved.</li>
		{/each}
	</ul>
</Sheet>
