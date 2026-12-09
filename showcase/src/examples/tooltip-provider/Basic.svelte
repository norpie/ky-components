<script lang="ts">
	import { IconButton, TooltipProvider } from 'ky-components';
	import { InfoIcon } from 'phosphor-svelte';
</script>

<TooltipProvider>
	<IconButton label="Hover or focus for the tooltip" icon={InfoIcon} />
</TooltipProvider>
