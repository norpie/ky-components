<script lang="ts">
	import { IconButton } from 'ky-components';
	import BellIcon from 'phosphor-svelte/lib/BellIcon';
	import GearIcon from 'phosphor-svelte/lib/GearIcon';
	import HouseIcon from 'phosphor-svelte/lib/HouseIcon';
</script>

<div class="flex gap-2">
	<IconButton label="Home" icon={HouseIcon} href="#links" />
	<IconButton label="Alerts" icon={BellIcon} href="#links" active />
	<IconButton label="Settings" icon={GearIcon} href="#links" disabled />
</div>
