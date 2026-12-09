<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		label: string;
		/** Unit or denomination, shown under the label: "$ / unit", "kg". */
		hint?: string;
		children: Snippet;
		class?: string;
	}

	let { label, hint, children, class: className }: Props = $props();
</script>

<!-- The control is wrapped rather than paired by id: implicit association cannot go stale
     when a screen copies a field and forgets to change the id. -->
<label class={cn('grid gap-1.5 text-sm text-ink', className)}>
	<span class="font-medium">{label}</span>
	{#if hint}<span class="font-mono text-2xs font-normal text-ink-muted">{hint}</span>{/if}
	{@render children()}
</label>
