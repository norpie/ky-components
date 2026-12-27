<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** A short heading, such as "No suppliers yet". */
		title?: string;
		/** The title's heading level; it changes the semantics only, not the size. */
		as?: 'h2' | 'h3' | 'h4';
		/** The sentence, such as "No records match". */
		children: Snippet;
		/** A button or link under the text. */
		action?: Snippet;
	}

	let { title, as = 'h2', children, action, class: className, ...rest }: Props = $props();
</script>

<div {...rest} class={cn('flex min-w-0 flex-col items-start gap-1 p-6 text-left', className)}>
	{#if title}
		<svelte:element this={as} class="text-base font-medium text-ink">{title}</svelte:element>
	{/if}
	<p class="max-w-prose text-sm wrap-anywhere text-ink-muted">{@render children()}</p>
	{#if action}<div class="mt-2">{@render action()}</div>{/if}
</div>
