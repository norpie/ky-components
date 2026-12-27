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
		accent: 'text-link active:text-[color-mix(in_srgb,var(--color-link)_70%,var(--color-ink))]',
		ink: 'text-ink active:text-ink-muted',
		muted:
			'text-ink-muted hover:text-ink active:text-[color-mix(in_srgb,var(--color-ink)_70%,var(--color-link))]'
	};
</script>

<a
	{...rest}
	class={cn(
		'rounded-control wrap-anywhere transition-[color] duration-fast',
		tones[tone],
		'underline-offset-2 hover:underline',
		className
	)}
>
	{@render children()}
</a>
