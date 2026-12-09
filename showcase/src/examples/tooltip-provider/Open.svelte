<script lang="ts">
	import { IconButton, TooltipProvider } from 'ky-components';
	import { InfoIcon } from 'phosphor-svelte';
	let open = $state(true);
</script>

<TooltipProvider>
	<IconButton label="Hover or focus for the tooltip" icon={InfoIcon} bind:tooltipOpen={open} />
</TooltipProvider>
