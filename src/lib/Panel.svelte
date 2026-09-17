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
		as?: 'h1' | 'h2';
		/** Rendered opposite the title: a text action, a badge, a caption. */
		action?: Snippet;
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
		class: className,
		...rest
	}: Props = $props();
</script>

<!-- Padding and the gap under the header are the panel's, not the caller's. They used to be
     the caller's, and six call sites wanting the same 18–20px produced five different
     numbers. A panel whose content meets its own edge — a tab strip — says `p-0`, and
     tailwind-merge lets that win. -->
<section
	class={cn('min-w-0 rounded-soft bg-surface p-5 shadow-panel', className)}
	aria-labelledby={titleId}
	{...rest}
>
	{#if eyebrow || title || action}
		<!-- The gap sits under the header rather than over the children: wrapping the
		     children would put a div between the panel and a flex or grid child that is
		     sized by it, which is how the chart panel gives its plot the height left over.
		     `shrink-0` is there for the same reason. -->
		<div class="mb-4 flex shrink-0 items-start justify-between gap-3.5">
			<div class="min-w-0">
				{#if eyebrow}<Eyebrow>{eyebrow}</Eyebrow>{/if}
				{#if title}
					<svelte:element
						this={as}
						id={titleId}
						class={cn(
							'mt-1 flex items-center gap-2 font-medium text-ink',
							as === 'h1' ? 'text-xl' : 'text-lg'
						)}
					>
						<!-- Sized in em rather than the 19px the rail buttons use, so the icon grows with
						     the heading it is set against and with a host that moves its root font size. -->
						{#if Icon}
							<span class="shrink-0 text-purple"><Icon size="1.15em" weight="light" /></span>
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
