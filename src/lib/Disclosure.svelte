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
		/** Classes for the summary, whose text is small and muted by default. */
		summaryClass?: string;
	}

	let {
		summary,
		children,
		open = $bindable(),
		ontoggle,
		class: className,
		summaryClass,
		...rest
	}: Props = $props();

	// Someone may have opened it before the page hydrated. `bind:open`, or an `open` attribute that is
	// undefined, would close it then, so an unset `open` is left off and takes the element's state.
	const attributes = $derived(open === undefined ? {} : { open });
	function adopt(details: HTMLDetailsElement) {
		if (details.open) open = true;
	}
</script>

<details
	{...rest}
	{...attributes}
	{@attach adopt}
	ontoggle={(event) => {
		open = event.currentTarget.open;
		ontoggle?.(event);
	}}
	class={className}
>
	<summary
		class={cn(
			'flex w-fit cursor-pointer list-none items-center gap-1 rounded-control text-2xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple [&::-webkit-details-marker]:hidden',
			summaryClass
		)}
	>
		<!-- Not `group-open:`, which in a nested disclosure would follow the outer one. -->
		<svg
			viewBox="0 0 12 12"
			class="size-2.5 shrink-0 stroke-current transition-transform [[open]>summary>&]:rotate-90"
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
