<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLAnchorAttributes {
		children: Snippet;
	}

	let { children, class: className, ...rest }: Props = $props();
</script>

<a
	{...rest}
	class={cn(
		'rounded-control wrap-anywhere text-link underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple',
		className
	)}
>
	{@render children()}
</a>
