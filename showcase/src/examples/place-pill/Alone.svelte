<script lang="ts">
	import { PlaceMenu, PlaceMenuGroup, PlaceMenuItem, PlacePill } from 'ky-components/media';
	import GearSixIcon from 'phosphor-svelte/lib/GearSixIcon';
	import HouseIcon from 'phosphor-svelte/lib/HouseIcon';
	import NotePencilIcon from 'phosphor-svelte/lib/NotePencilIcon';
</script>

<PlacePill label="Where you are" place={{ label: 'Start', icon: HouseIcon }} searchHref="#search">
	{#snippet menu()}
		<PlaceMenu>
			<PlaceMenuGroup label="You">
				<PlaceMenuItem href="#start" label="Start" icon={HouseIcon} current />
				<PlaceMenuItem href="#notes" label="Notes" icon={NotePencilIcon} />
				<PlaceMenuItem href="#preferences" label="Preferences" icon={GearSixIcon} />
			</PlaceMenuGroup>
		</PlaceMenu>
	{/snippet}
</PlacePill>
