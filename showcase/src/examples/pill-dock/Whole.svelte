<script lang="ts">
	import { createDraft, Field, IconButton, Input, Page, PageHeader, SaveBar } from 'ky-components';
	import {
		PillDock,
		PlaceMenu,
		PlaceMenuGroup,
		PlaceMenuItem,
		PlacePill,
		PlayerPill
	} from 'ky-components/media';
	import BellIcon from 'phosphor-svelte/lib/BellIcon';
	import BookmarkSimpleIcon from 'phosphor-svelte/lib/BookmarkSimpleIcon';
	import ClockIcon from 'phosphor-svelte/lib/ClockIcon';
	import GearSixIcon from 'phosphor-svelte/lib/GearSixIcon';
	import HouseIcon from 'phosphor-svelte/lib/HouseIcon';
	import ListIcon from 'phosphor-svelte/lib/ListIcon';
	import MicrophoneStageIcon from 'phosphor-svelte/lib/MicrophoneStageIcon';
	import SquaresFourIcon from 'phosphor-svelte/lib/SquaresFourIcon';

	const draft = createDraft({ device: 'Kitchen radio', back: '10', on: '30' });

	const views = [
		{ label: 'Latest', icon: ClockIcon },
		{ label: 'Everything', icon: SquaresFourIcon },
		{ label: 'Saved', icon: BookmarkSimpleIcon }
	];

	let view = $state('Latest');
	let open = $state(false);
	let playing = $state(false);
</script>

<!-- The box stands for the window, so that the dock stays inside the preview. -->
<div class="relative flex h-dvh max-h-full flex-col [contain:layout]">
	<div class="min-h-0 flex-1 overflow-y-auto">
		<Page width="narrow">
			<!-- On a phone the pill has no menu button, so the host has one. -->
			<div class="flex justify-between md:hidden">
				<IconButton label="Menu" icon={ListIcon} round onclick={() => (open = true)} />
				<IconButton label="Notices" icon={BellIcon} round />
			</div>
			<PageHeader title="Playback" summary="Change a field and the pills make way for the bar." />
			<div class="flex flex-col gap-3 pb-(--bottom-bar-height)">
				<Field label="Name of this device"><Input bind:value={draft.value.device} /></Field>
				<Field label="Seconds to skip back"><Input bind:value={draft.value.back} /></Field>
				<Field label="Seconds to skip on"><Input bind:value={draft.value.on} /></Field>
			</div>
			<SaveBar
				dirty={draft.dirty}
				onsave={() => draft.commit(draft.snapshot())}
				ondiscard={() => draft.reset()}
			/>
		</Page>
	</div>

	<PillDock>
		<PlayerPill
			title="Morning on the Jetty"
			sub="The Harbour Quartet"
			progress={0.4}
			tint="#c98a3c"
			{playing}
			onopen={() => {}}
			onplaypause={() => (playing = !playing)}
			onnext={() => {}}
		/>
		<PlacePill
			place={{ label: 'Concerts', icon: MicrophoneStageIcon }}
			tabs={views.map((tab) => ({
				...tab,
				current: tab.label === view,
				onclick: () => (view = tab.label)
			}))}
			menuLabel="All places"
			bind:open
			onsearch={() => {}}
		>
			{#snippet menu()}
				<PlaceMenu>
					<PlaceMenuGroup>
						<PlaceMenuItem href="#start" label="Start" icon={HouseIcon} />
					</PlaceMenuGroup>
					<PlaceMenuGroup label="You">
						<PlaceMenuItem href="#preferences" label="Preferences" icon={GearSixIcon} />
					</PlaceMenuGroup>
				</PlaceMenu>
			{/snippet}
		</PlacePill>
	</PillDock>
</div>
