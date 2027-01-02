<script lang="ts">
	import { Portal } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { createOverlay } from './overlay.svelte.js';

	/** The portal of an overlay that can open over a dialog. What opened last is stacked on top. */
	let { overlay, children }: { overlay: ReturnType<typeof createOverlay>; children: Snippet } =
		$props();
</script>

{#key overlay.place}
	<Portal>
		<span hidden {@attach overlay.mark}></span>
		{@render children()}
	</Portal>
{/key}
