<script lang="ts">
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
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
	class={cn(
		// The height follows the content where the browser can animate to it; elsewhere it opens at
		// once. It is clipped only while it moves: `overflow` waits for the end of an opening, so
		// that focus rings and popups inside aren't cut off.
		'[&::details-content]:flow-root',
		'motion-safe:supports-[interpolate-size:allow-keywords]:[&::details-content]:h-0 motion-safe:supports-[interpolate-size:allow-keywords]:[&::details-content]:overflow-clip motion-safe:supports-[interpolate-size:allow-keywords]:[&::details-content]:[interpolate-size:allow-keywords]',
		'motion-safe:supports-[interpolate-size:allow-keywords]:[&::details-content]:[transition:height_var(--transition-duration-base)_var(--ease-move),content-visibility_var(--transition-duration-base)_allow-discrete,overflow_0s_allow-discrete]',
		'motion-safe:supports-[interpolate-size:allow-keywords]:[&[open]::details-content]:h-auto motion-safe:supports-[interpolate-size:allow-keywords]:[&[open]::details-content]:overflow-visible',
		'motion-safe:supports-[interpolate-size:allow-keywords]:[&[open]::details-content]:[transition:height_var(--transition-duration-base)_var(--ease-move),content-visibility_var(--transition-duration-base)_allow-discrete,overflow_0s_var(--transition-duration-base)_allow-discrete]',
		// With less movement the content only fades in.
		'motion-reduce:[&::details-content]:opacity-0 motion-reduce:[&::details-content]:transition-opacity motion-reduce:[&::details-content]:duration-base motion-reduce:[&[open]::details-content]:opacity-100',
		className
	)}
>
	<summary
		class={cn(
			'flex min-h-[var(--touch-size,auto)] w-fit cursor-pointer list-none items-center gap-1 rounded-control text-2xs text-ink-muted transition-[color] hover:text-ink [&::-webkit-details-marker]:hidden',
			summaryClass
		)}
	>
		<!-- Not `group-open:`, which in a nested disclosure would follow the outer one. -->
		<CaretRightIcon
			weight="light"
			aria-hidden="true"
			class="size-3 shrink-0 transition-transform duration-base ease-move motion-reduce:transition-none [[open]>summary>&]:rotate-90"
		/>
		<span class="min-w-0 wrap-anywhere">
			{#if typeof summary === 'string'}{summary}{:else}{@render summary()}{/if}
		</span>
	</summary>
	<div class="mt-2 min-w-0">
		{@render children()}
	</div>
</details>
