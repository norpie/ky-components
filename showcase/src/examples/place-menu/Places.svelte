<script lang="ts">
	import { IconButton } from 'ky-components';
	import { PlaceMenu, PlaceMenuGroup, PlaceMenuItem } from 'ky-components/media';
	import BroadcastIcon from 'phosphor-svelte/lib/BroadcastIcon';
	import ChalkboardTeacherIcon from 'phosphor-svelte/lib/ChalkboardTeacherIcon';
	import DotsSixVerticalIcon from 'phosphor-svelte/lib/DotsSixVerticalIcon';
	import EnvelopeSimpleIcon from 'phosphor-svelte/lib/EnvelopeSimpleIcon';
	import GearSixIcon from 'phosphor-svelte/lib/GearSixIcon';
	import HouseIcon from 'phosphor-svelte/lib/HouseIcon';
	import MicrophoneStageIcon from 'phosphor-svelte/lib/MicrophoneStageIcon';
	import NotePencilIcon from 'phosphor-svelte/lib/NotePencilIcon';
	import VideoCameraIcon from 'phosphor-svelte/lib/VideoCameraIcon';

	const shelves = [
		{ name: 'Lectures', icon: ChalkboardTeacherIcon, note: '24 talks' },
		{ name: 'Concerts', icon: MicrophoneStageIcon, note: '61 evenings' },
		{ name: 'Home videos', icon: VideoCameraIcon, note: '380 clips' },
		{ name: 'Radio plays and readings from the club', icon: BroadcastIcon, note: '9 plays' }
	];

	let current = $state('Concerts');

	// An app's router does this; here the address stays as it is.
	const go = (name: string) => (event: MouseEvent) => {
		event.preventDefault();
		current = name;
	};
</script>

<PlaceMenu aria-label="Places" class="w-full">
	<PlaceMenuGroup>
		<PlaceMenuItem
			href="#start"
			label="Start"
			icon={HouseIcon}
			current={current === 'Start'}
			onclick={go('Start')}
		/>
	</PlaceMenuGroup>
	<PlaceMenuGroup label="Shelves" note="Hold a grip to move">
		{#each shelves as shelf (shelf.name)}
			<PlaceMenuItem
				href="#shelf"
				label={shelf.name}
				icon={shelf.icon}
				note={shelf.note}
				current={current === shelf.name}
				onclick={go(shelf.name)}
			>
				{#snippet action()}
					<IconButton label="Move {shelf.name}" icon={DotsSixVerticalIcon} size="md" />
				{/snippet}
			</PlaceMenuItem>
		{/each}
	</PlaceMenuGroup>
	<PlaceMenuGroup label="You">
		<PlaceMenuItem href="#notes" label="Notes" icon={NotePencilIcon} onclick={go('Notes')} />
		<PlaceMenuItem href="#preferences" label="Preferences" icon={GearSixIcon} />
	</PlaceMenuGroup>
	<PlaceMenuGroup label="Household" note="Owners only">
		<PlaceMenuItem
			href="#invites"
			label="Invites"
			icon={EnvelopeSimpleIcon}
			count={2}
			countLabel="waiting"
		/>
	</PlaceMenuGroup>
</PlaceMenu>
