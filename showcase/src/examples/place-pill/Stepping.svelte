<script lang="ts">
	import {
		PlaceMenu,
		PlaceMenuGroup,
		PlaceMenuItem,
		PlacePill,
		type PillTab
	} from 'ky-components/media';
	import BookmarkSimpleIcon from 'phosphor-svelte/lib/BookmarkSimpleIcon';
	import ChalkboardTeacherIcon from 'phosphor-svelte/lib/ChalkboardTeacherIcon';
	import ClockIcon from 'phosphor-svelte/lib/ClockIcon';
	import MicrophoneStageIcon from 'phosphor-svelte/lib/MicrophoneStageIcon';
	import SquaresFourIcon from 'phosphor-svelte/lib/SquaresFourIcon';
	import VideoCameraIcon from 'phosphor-svelte/lib/VideoCameraIcon';

	const places = [
		{ label: 'Lectures', icon: ChalkboardTeacherIcon },
		{ label: 'Concerts', icon: MicrophoneStageIcon },
		{ label: 'Home videos', icon: VideoCameraIcon }
	];
	const views = [
		{ label: 'Latest', icon: ClockIcon },
		{ label: 'Everything', icon: SquaresFourIcon },
		{ label: 'Saved', icon: BookmarkSimpleIcon }
	];

	let at = $state(1);
	let view = $state('Latest');
	let said = $state('');

	const neighbour = (by: number) => places[(at + by + places.length) % places.length];
	const step = (by: number) => (at = (at + by + places.length) % places.length);

	const tabs: PillTab[] = $derived(
		views.map((tab) => ({
			...tab,
			current: tab.label === view,
			onclick: () => (view = tab.label)
		}))
	);
</script>

<!-- The room above is for the name that a swipe shows. -->
<div class="flex flex-col items-center gap-3 pt-6">
	<PlacePill
		label="Places"
		place={places[at]}
		{tabs}
		menuLabel="All places"
		previous={neighbour(-1).label}
		next={neighbour(1).label}
		onstep={step}
		onsearch={() => (said = `Search in ${places[at].label}`)}
	>
		{#snippet menu()}
			<PlaceMenu>
				<PlaceMenuGroup label="Shelves">
					{#each places as place, i (place.label)}
						<PlaceMenuItem
							href="#{i}"
							label={place.label}
							icon={place.icon}
							current={i === at}
							onclick={(event) => {
								event.preventDefault();
								at = i;
							}}
						/>
					{/each}
				</PlaceMenuGroup>
			</PlaceMenu>
		{/snippet}
	</PlacePill>
	<p class="text-sm text-ink-muted" role="status">{said || `${places[at].label}: ${view}`}</p>
</div>
