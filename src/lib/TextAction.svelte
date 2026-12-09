<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLButtonAttributes {
		children: Snippet;
		/**
		 * `danger` stays muted until hovered, so a Cancel in a row of actions does not read
		 * as the thing to press. It is only for that case — a destructive action **beside
		 * siblings**. A row whose only action is Cancel takes the default tone, because
		 * muted grey is close to the disabled colour and a lone one reads as unavailable
		 * rather than as understated.
		 */
		tone?: 'accent' | 'danger';
	}

	let { children, tone = 'accent', type = 'button', class: className, ...rest }: Props = $props();
</script>

<button
	{type}
	class={cn(
		'py-0.75 text-sm transition-colors disabled:text-ink-faint',
		tone === 'danger'
			? 'text-ink-muted enabled:hover:text-red'
			: 'text-purple enabled:hover:text-purple-hover',
		className
	)}
	{...rest}
>
	{@render children()}
</button>
