<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	type Variant = 'primary' | 'secondary' | 'ghost' | 'buy' | 'sell';

	interface Props extends HTMLButtonAttributes {
		children: Snippet;
		variant?: Variant;
	}

	let {
		children,
		variant = 'secondary',
		type = 'button',
		class: className,
		...rest
	}: Props = $props();

	// No width and no margin: both are the caller's layout, and baking them in is what
	// forced `.activity-export` and `.modal-actions .ky-button` to undo them.
	const base =
		'inline-flex h-9.5 items-center justify-center rounded-control border border-transparent px-3 text-sm font-medium transition-colors disabled:opacity-50';

	const variants: Record<Variant, string> = {
		primary: 'bg-purple text-white enabled:hover:bg-purple-hover',
		secondary: 'border-line-strong text-ink enabled:hover:bg-surface-strong',
		ghost: 'text-purple enabled:hover:bg-purple-soft',
		buy: 'bg-green text-ink-on-green enabled:hover:brightness-110',
		sell: 'bg-red text-ink-on-red enabled:hover:brightness-110'
	};
</script>

<button {type} class={cn(base, variants[variant], className)} {...rest}>
	{@render children()}
</button>
