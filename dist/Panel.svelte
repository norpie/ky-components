<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import { cn } from './cn.js';
	import Eyebrow from './Eyebrow.svelte';
	import type { IconProps } from './types.js';

	interface Props {
		children: Snippet;
		/** Small uppercase kicker above the title. */
		eyebrow?: string;
		title?: string;
		/** Drawn in the accent, on the title's own line. Needs a title to sit beside. */
		icon?: Component<IconProps>;
		/** Set when the panel's own aria-labelledby should point at the heading. */
		titleId?: string;
		/** The title's heading level. `h3` is for a panel inside another, at `text-base`. */
		as?: 'h1' | 'h2' | 'h3';
		/** Rendered opposite the title: a text action, a badge, a caption. */
		action?: Snippet;
		/** No padding on the panel; the header keeps its inset, so a list can meet the edges below it. */
		flush?: boolean;
		class?: string;
		'aria-label'?: string;
	}

	let {
		children,
		eyebrow,
		title,
		icon: Icon,
		titleId,
		as = 'h2',
		action,
		flush = false,
		class: className,
		...rest
	}: Props = $props();
</script>

<!-- The border is there because in the light scheme the panel and the canvas are the same
     white, so nothing else separates them. Padding and the gap under the header are the
     panel's, not the caller's. They used to be the caller's, and six call sites wanting the
     same 18–20px produced five different numbers. `flush` removes the panel's padding for
     content that meets its own edge, and the header keeps its inset. A panel with no header
     says `p-0` instead, and tailwind-merge lets that win. -->
<section
	class={cn(
		'min-w-0 rounded-panel border border-line bg-surface-raised p-5',
		flush && 'p-0',
		className
	)}
	aria-labelledby={titleId}
	{...rest}
>
	{#if eyebrow || title || action}
		<!-- The gap sits under the header rather than over the children: wrapping the
		     children would put a div between the panel and a flex or grid child that is
		     sized by it, which is how the chart panel gives its plot the height left over.
		     `shrink-0` is there for the same reason. -->
		<div class={cn('mb-4 flex shrink-0 items-start justify-between gap-3.5', flush && 'px-5 pt-5')}>
			<div class="min-w-0">
				{#if eyebrow}<Eyebrow>{eyebrow}</Eyebrow>{/if}
				{#if title}
					<svelte:element
						this={as}
						id={titleId}
						class={cn(
							'mt-1 flex items-center gap-2 font-medium wrap-anywhere text-ink',
							as === 'h1' ? 'text-xl' : as === 'h3' ? 'text-base' : 'text-lg'
						)}
					>
						<!-- Sized in em rather than the 19px the rail buttons use, so the icon grows with
						     the heading it is set against and with a host that moves its root font size. -->
						{#if Icon}
							<span class="shrink-0 text-ink-muted"><Icon size="1.15em" weight="light" /></span>
						{/if}
						{title}
					</svelte:element>
				{/if}
			</div>
			{#if action}{@render action()}{/if}
		</div>
	{/if}
	{@render children()}
</section>
