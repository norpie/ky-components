<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();
</script>

<span class={cn('block text-xs font-medium tracking-[0.06em] text-ink-muted uppercase', className)}>
	{@render children()}
</span>
