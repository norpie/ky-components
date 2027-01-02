<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();
</script>

<!-- `wrap-anywhere` would let a flex row squeeze this below its longest word. -->
<span
	class={cn(
		'block text-xs font-medium tracking-[0.06em] wrap-break-word text-ink-muted uppercase',
		className
	)}
>
	{@render children()}
</span>
