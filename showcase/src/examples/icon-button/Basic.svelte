<script lang="ts">
	import { IconButton } from 'ky-components';
	import { BellIcon, GearIcon, HouseIcon } from 'phosphor-svelte';

	let active = $state('home');
</script>

<div class="flex gap-2">
	<IconButton
		label="Home"
		icon={HouseIcon}
		active={active === 'home'}
		onclick={() => (active = 'home')}
	/>
	<IconButton
		label="Alerts"
		icon={BellIcon}
		active={active === 'alerts'}
		onclick={() => (active = 'alerts')}
	/>
	<IconButton label="Settings" icon={GearIcon} disabled />
</div>
