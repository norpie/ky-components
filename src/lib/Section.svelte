<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	type Size = 'sm' | 'base' | 'lg';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
		title: string;
		/** The title's heading level. */
		as?: 'h2' | 'h3' | 'h4';
		/** The title's text size. */
		size?: Size;
		/**
		 * The heading's id. It also names the section after the heading, which makes it a landmark, so
		 * set it only for a section a reader would want to jump to.
		 */
		titleId?: string;
		/** Rendered opposite the title: buttons, a text action, a caption. */
		actions?: Snippet;
		children: Snippet;
	}

	let {
		title,
		as = 'h2',
		size = 'sm',
		titleId,
		actions,
		children,
		class: className,
		...rest
	}: Props = $props();

	const sizes: Record<Size, string> = {
		sm: 'text-sm',
		base: 'text-base',
		lg: 'text-lg'
	};
</script>

<section class={cn('min-w-0', className)} aria-labelledby={titleId} {...rest}>
	<div class="mb-3 flex flex-wrap items-center justify-between gap-3">
		<svelte:element
			this={as}
			id={titleId}
			class={cn('min-w-0 font-medium wrap-anywhere text-ink', sizes[size])}
		>
			{title}
		</svelte:element>
		{#if actions}
			<div class="flex min-w-0 flex-wrap items-center gap-3">
				{@render actions()}
			</div>
		{/if}
	</div>
	{@render children()}
</section>
