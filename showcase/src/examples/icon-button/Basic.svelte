<script lang="ts">
	import { IconButton } from 'ky-components';
	import BellIcon from 'phosphor-svelte/lib/BellIcon';
	import GearIcon from 'phosphor-svelte/lib/GearIcon';
	import HouseIcon from 'phosphor-svelte/lib/HouseIcon';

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
