<script lang="ts">
	import { IconButton } from 'ky-components';
	import { BellIcon, GearIcon, HouseIcon } from 'phosphor-svelte';
</script>

<div class="flex gap-2">
	<IconButton label="Home" icon={HouseIcon} href="#links" />
	<IconButton label="Alerts" icon={BellIcon} href="#links" active />
	<IconButton label="Settings" icon={GearIcon} href="#links" disabled />
</div>
