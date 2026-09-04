<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();
</script>

<span class={cn('block font-mono text-xs tracking-[0.04em] text-ink-muted uppercase', className)}>
	{@render children()}
</span>
