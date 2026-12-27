<script lang="ts">
	import { Menu, MenuItem, MenuSeparator } from 'ky-components';
	import { SwipeRow } from 'ky-components/mobile';
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';
	import PushPinIcon from 'phosphor-svelte/lib/PushPinIcon';
	import TrashIcon from 'phosphor-svelte/lib/TrashIcon';

	let parcels = $state([
		{ id: 1, name: 'Walking boots', status: 'Out for delivery', pinned: false },
		{ id: 2, name: 'Seed packets', status: 'At the sorting centre', pinned: true },
		{ id: 3, name: 'A very long parcel name that has to wrap', status: 'Sent', pinned: false }
	]);

	const pin = (id: number) => {
		const parcel = parcels.find((other) => other.id === id);
		if (parcel) parcel.pinned = !parcel.pinned;
	};
	const remove = (id: number) => (parcels = parcels.filter((other) => other.id !== id));
</script>

<ul class="w-full divide-y divide-line border-y border-line">
	{#each parcels as parcel (parcel.id)}
		<li>
			<SwipeRow
				actions={[
					{
						label: parcel.pinned ? 'Unpin' : 'Pin',
						icon: PushPinIcon,
						onselect: () => pin(parcel.id)
					},
					{ label: 'Delete', icon: TrashIcon, tone: 'danger', onselect: () => remove(parcel.id) }
				]}
			>
				<div class="flex items-center gap-3 py-2.5 pr-2 pl-3">
					<div class="min-w-0 flex-1">
						<a
							href="#parcel-{parcel.id}"
							id="parcel-{parcel.id}"
							class="rounded-control font-medium wrap-anywhere text-link hover:underline"
						>
							{parcel.name}
						</a>
						<span class="flex items-center gap-1.5 text-sm text-ink-muted">
							{#if parcel.pinned}
								<PushPinIcon size="1em" weight="fill" aria-label="Pinned" />
							{/if}
							{parcel.status}
						</span>
					</div>
					<Menu variant="ghost" square label="Actions for {parcel.name}" title={parcel.name}>
						{#snippet trigger()}<DotsThreeIcon size={22} weight="bold" />{/snippet}
						<MenuItem onSelect={() => pin(parcel.id)}>
							<PushPinIcon size="1.15em" weight="light" />
							{parcel.pinned ? 'Unpin' : 'Pin'}
						</MenuItem>
						<MenuSeparator />
						<MenuItem danger onSelect={() => remove(parcel.id)}>
							<TrashIcon size="1.15em" weight="light" />
							Delete
						</MenuItem>
					</Menu>
				</div>
			</SwipeRow>
		</li>
	{:else}
		<li class="px-3 py-3 text-sm text-ink-muted">No parcels on the way.</li>
	{/each}
</ul>
