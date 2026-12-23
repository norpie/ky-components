<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLAnchorAttributes {
		children: Snippet;
		/**
		 * `accent` is the link colour. `ink` and `muted` are for a link that should not stand out; a
		 * `muted` one darkens to ink under the pointer.
		 */
		tone?: 'accent' | 'ink' | 'muted';
	}

	let { children, tone = 'accent', class: className, ...rest }: Props = $props();

	const tones = {
		accent: 'text-link',
		ink: 'text-ink',
		muted: 'text-ink-muted hover:text-ink'
	};
</script>

<a
	{...rest}
	class={cn(
		'rounded-control wrap-anywhere',
		tones[tone],
		'underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple',
		className
	)}
>
	{@render children()}
</a>
