<script lang="ts">
	import { IconButton } from 'ky-components';
	import BellIcon from 'phosphor-svelte/lib/BellIcon';
	import GearIcon from 'phosphor-svelte/lib/GearIcon';
	import HouseIcon from 'phosphor-svelte/lib/HouseIcon';
</script>

<div class="flex w-48 flex-col gap-1">
	<IconButton showLabel label="Home" icon={HouseIcon} active />
	<IconButton showLabel label="Alerts" icon={BellIcon} />
	<IconButton showLabel label="Settings" icon={GearIcon} disabled />
</div>
