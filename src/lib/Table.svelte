<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children: Snippet;
		/** Applied to the scroll container, which is where a height belongs. */
		class?: string;
	}

	let { children, class: className }: Props = $props();
</script>

<div class={cn('overflow-auto', className)}>
	<table class="w-full border-collapse text-sm">
		{@render children()}
	</table>
</div>
