<script lang="ts">
	import {
		MediaCard,
		PlaceMenu,
		PlaceMenuGroup,
		PlaceMenuItem,
		PlayerPill,
		Shelf,
		TvBar,
		TvScreen
	} from 'ky-components/media';
	import BroadcastIcon from 'phosphor-svelte/lib/BroadcastIcon';
	import ChalkboardTeacherIcon from 'phosphor-svelte/lib/ChalkboardTeacherIcon';
	import EnvelopeSimpleIcon from 'phosphor-svelte/lib/EnvelopeSimpleIcon';
	import GearSixIcon from 'phosphor-svelte/lib/GearSixIcon';
	import MicrophoneStageIcon from 'phosphor-svelte/lib/MicrophoneStageIcon';
	import NotePencilIcon from 'phosphor-svelte/lib/NotePencilIcon';
	import TelevisionSimpleIcon from 'phosphor-svelte/lib/TelevisionSimpleIcon';

	const places = ['Start', 'Films', 'Series', 'Records'];
	let at = $state('Start');

	const words = ['Tide', 'Meadow', 'Ember', 'Granite', 'Cedar', 'Signal', 'Juniper', 'Atlas'];
	const rows = ['Carry on', 'New this week', 'From the garden'];

	// Where the app has no router, the click marks the place.
	function pick(event: MouseEvent) {
		const link = (event.target as Element).closest('a[href^="#place-"]');
		if (link) at = link.textContent!.trim();
	}
</script>

<TvScreen>
	{#snippet bar()}
		<TvBar
			items={places.map((label) => ({
				label,
				href: `#place-${label}`,
				current: label === at
			}))}
			onsearch={() => (at = 'Start')}
			onclick={pick}
		>
			{#snippet start()}
				<TelevisionSimpleIcon aria-label="Den" class="size-8 text-accent-ink" />
			{/snippet}
			{#snippet menu()}
				<PlaceMenu>
					<PlaceMenuGroup label="Shelves">
						<PlaceMenuItem
							href="#lectures"
							label="Lectures"
							icon={ChalkboardTeacherIcon}
							note="24 talks"
						/>
						<PlaceMenuItem
							href="#concerts"
							label="Concerts"
							icon={MicrophoneStageIcon}
							note="61 evenings"
						/>
						<PlaceMenuItem href="#radio" label="Radio plays" icon={BroadcastIcon} note="9 plays" />
					</PlaceMenuGroup>
					<PlaceMenuGroup label="You">
						<PlaceMenuItem href="#notes" label="Notes" icon={NotePencilIcon} />
						<PlaceMenuItem href="#preferences" label="Preferences" icon={GearSixIcon} />
						<PlaceMenuItem
							href="#invites"
							label="Invites"
							icon={EnvelopeSimpleIcon}
							count={2}
							countLabel="waiting"
						/>
					</PlaceMenuGroup>
				</PlaceMenu>
			{/snippet}
			{#snippet end()}
				<!-- Left out where the places leave no room for it. -->
				<div class="@container flex w-full justify-end">
					<PlayerPill
						title="Rain on the Shed Roof"
						sub="The Allotment Trio"
						progress={0.35}
						href="#player"
						class="hidden w-64 @min-[12rem]:flex"
					/>
				</div>
			{/snippet}
		</TvBar>
	{/snippet}

	<div class="-mx-(--tv-margin) flex flex-col gap-2">
		{#each rows as row, r (row)}
			<Shelf title={row} count={12} inset="var(--tv-margin)" itemWidth="calc(var(--spacing) * 48)">
				{#snippet item(i)}
					<MediaCard
						title="{words[(i + r * 3) % 8]} {i + 1}"
						sub="{12 + ((i * 7) % 80)} min"
						shape="landscape"
						progress={r === 0 ? ((i * 37) % 80) / 100 + 0.1 : undefined}
						href="#{r}-{i}"
					/>
				{/snippet}
			</Shelf>
		{/each}
	</div>
</TvScreen>
