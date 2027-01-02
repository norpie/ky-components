<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	type Size = 'sm' | 'base' | 'lg';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
		title: string;
		/** The title's heading level. */
		as?: 'h2' | 'h3' | 'h4';
		/** The title's text size. `sm` is for a dense dashboard with many sections. */
		size?: Size;
		/** Of the title, such as `font-mono` for the name of a machine. */
		titleClass?: string;
		/** Muted text under the title. */
		description?: string;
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
		size = 'lg',
		titleClass,
		description,
		titleId,
		actions,
		children,
		class: className,
		...rest
	}: Props = $props();

	const sizes: Record<Size, string> = {
		sm: 'text-sm font-medium',
		base: 'text-base font-semibold',
		lg: 'text-lg font-semibold'
	};
</script>

<section class={cn('min-w-0', className)} aria-labelledby={titleId} {...rest}>
	<div
		class={cn(
			'mb-3 flex flex-wrap justify-between gap-3',
			description ? 'items-start' : 'items-center'
		)}
	>
		<!-- With a basis, a long description wraps beside the actions instead of pushing them under. -->
		<div class={cn('min-w-0', description && 'flex-[1_1_14rem]')}>
			<svelte:element
				this={as}
				id={titleId}
				class={cn('wrap-anywhere text-ink', sizes[size], titleClass)}
			>
				{title}
			</svelte:element>
			{#if description}
				<p class="mt-0.5 text-sm wrap-anywhere text-ink-muted">{description}</p>
			{/if}
		</div>
		{#if actions}
			<div class="flex min-w-0 flex-wrap items-center gap-3">
				{@render actions()}
			</div>
		{/if}
	</div>
	{@render children()}
</section>
