<script lang="ts">
	import type { Snippet } from 'svelte';
	import { setTooltipSide, type TooltipSide } from './tooltipSide.js';

	/** Where the tooltips of the `IconButton`s inside open, unless one says so itself. */
	let { side, children }: { side: TooltipSide; children: Snippet } = $props();

	setTooltipSide(() => side);
</script>

{@render children()}
