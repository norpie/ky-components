<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import type { IconProps } from './types.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** A short heading, such as "No suppliers yet". */
		title?: string;
		/** The title's heading level; it changes the semantics only, not the size. */
		as?: 'h2' | 'h3' | 'h4';
		/** The sentence, such as "No records match". */
		children?: Snippet;
		/** Drawn above the title, for decoration: a screen reader skips it. */
		icon?: Component<IconProps>;
		/** Buttons or links under the text. */
		action?: Snippet;
	}

	let {
		title,
		as = 'h2',
		children,
		icon: Icon,
		action,
		class: className,
		...rest
	}: Props = $props();
</script>

<div {...rest} class={cn('flex min-w-0 flex-col items-start gap-1 py-6 text-left', className)}>
	{#if Icon}
		<span aria-hidden="true" class="mb-1 flex text-ink-muted">
			<Icon size={28} weight="light" />
		</span>
	{/if}
	{#if title}
		<svelte:element this={as} class="max-w-full text-base font-medium wrap-anywhere text-ink">
			{title}
		</svelte:element>
	{/if}
	{#if children}
		<p class="max-w-prose text-sm wrap-anywhere text-ink-muted">{@render children()}</p>
	{/if}
	{#if action}<div class="mt-2 flex flex-wrap gap-2">{@render action()}</div>{/if}
</div>
