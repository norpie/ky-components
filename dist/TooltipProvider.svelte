<script lang="ts">
	import { Tooltip } from 'bits-ui';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<!--
	`IconButton` renders a `Tooltip.Root`, which fails at render time with "Context
	Tooltip.Provider not found" unless a provider is above it. Exporting the provider from
	here rather than telling consumers to reach for bits-ui themselves is what makes the pair
	come from one module: a host that installed its own bits-ui would otherwise mount a
	provider under a different context key, and the error only appears once something renders.
-->
<Tooltip.Provider ignoreNonKeyboardFocus>
	{@render children()}
</Tooltip.Provider>
