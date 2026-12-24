<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLDetailsAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends Omit<HTMLDetailsAttributes, 'open' | 'summary' | 'children'> {
		/** What opens the content. Text, or a snippet for more than text. */
		summary: string | Snippet;
		children: Snippet;
		/** Whether the content is shown. Closed if unset. */
		open?: boolean;
		summaryClass?: string;
	}

	let {
		summary,
		children,
		open = $bindable(),
		class: className,
		summaryClass,
		...rest
	}: Props = $props();
</script>

<!-- A native `<details>` works before hydration, and find-in-page opens it. -->
<details {...rest} class={className} bind:open={() => open ?? false, (next) => (open = next)}>
	<summary
		class={cn(
			'flex w-fit cursor-pointer list-none items-center gap-1 rounded-control text-2xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple [&::-webkit-details-marker]:hidden',
			summaryClass
		)}
	>
		<!-- Turned by `open` rather than `group-open:`, which in a nested disclosure would follow
		     the outer one. -->
		<svg
			viewBox="0 0 12 12"
			class={cn('size-2.5 shrink-0 stroke-current transition-transform', open && 'rotate-90')}
			fill="none"
			stroke-width="1.4"
			aria-hidden="true"
		>
			<path d="M4.5 3 7.5 6 4.5 9" />
		</svg>
		<span class="min-w-0 wrap-anywhere">
			{#if typeof summary === 'string'}{summary}{:else}{@render summary()}{/if}
		</span>
	</summary>
	<div class="mt-2 min-w-0">
		{@render children()}
	</div>
</details>
