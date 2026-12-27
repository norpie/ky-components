<script lang="ts">
	import { Button, IconButton, Toaster, toast } from 'ky-components';
	import { SwipeRow } from 'ky-components/mobile';
	import TrashIcon from 'phosphor-svelte/lib/TrashIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';

	const all = [
		{ name: 'Oat milk', note: '2 cartons' },
		{ name: 'Lemons', note: '4' },
		{ name: 'Rye bread', note: '1 loaf, sliced' },
		{ name: 'Olive oil', note: 'The big bottle' }
	];
	let items = $state([...all]);

	function remove(item: (typeof all)[number]) {
		items = items.filter((other) => other.name !== item.name);
		toast.success(`${item.name} removed`, {
			duration: 10_000,
			action: {
				label: 'Undo',
				onclick: () =>
					(items = all.filter(
						(other) => other.name === item.name || items.some((kept) => kept.name === other.name)
					))
			}
		});
	}
</script>

<Toaster />

{#if items.length > 0}
	<ul class="w-full divide-y divide-line border-y border-line">
		{#each items as item (item.name)}
			<li>
				<SwipeRow
					dismiss={{
						label: 'Remove',
						icon: TrashIcon,
						tone: 'danger',
						onselect: () => remove(item)
					}}
				>
					<div class="flex items-center gap-3 py-2.5 pr-2 pl-3">
						<div class="min-w-0 flex-1">
							<span class="block font-medium wrap-anywhere">{item.name}</span>
							<span class="block text-sm text-ink-muted">{item.note}</span>
						</div>
						<IconButton icon={XIcon} label="Remove {item.name}" onclick={() => remove(item)} />
					</div>
				</SwipeRow>
			</li>
		{/each}
	</ul>
{:else}
	<div class="flex w-full items-center gap-3">
		<span class="text-sm text-ink-muted">Nothing left to buy.</span>
		<Button onclick={() => (items = [...all])}>Start over</Button>
	</div>
{/if}
