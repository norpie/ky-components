<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLButtonAttributes {
		children: Snippet;
		/**
		 * `accent` is the link colour. `danger` is an action in plain ink that turns red under
		 * the pointer, so it reads as available on its own and stays quieter than the accent
		 * next to it. Use it for a destructive or cancelling action, alone or beside siblings.
		 */
		tone?: 'accent' | 'danger';
	}

	let { children, tone = 'accent', type = 'button', class: className, ...rest }: Props = $props();
</script>

<button
	{type}
	class={cn(
		'rounded-control py-0.75 text-sm transition-colors disabled:text-ink-faint',
		tone === 'danger'
			? 'text-ink enabled:hover:text-red'
			: 'text-link underline-offset-2 enabled:hover:underline',
		className
	)}
	{...rest}
>
	{@render children()}
</button>
