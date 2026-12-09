<script>
	import { TooltipProvider } from 'ky-components';

	let { children } = $props();
</script>

<TooltipProvider>
	{@render children()}
</TooltipProvider>
