<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../cn.js';

	interface Props {
		/** A small heading over the rows, which also names the list. */
		label?: string;
		/** The heading's level. */
		as?: 'h2' | 'h3' | 'h4';
		/** `ChatRow`s. */
		children: Snippet;
		class?: string;
	}

	let { label, as = 'h2', children, class: className }: Props = $props();

	const id = $props.id();
</script>

<div class={cn('flex min-w-0 flex-col gap-1', className)}>
	{#if label}
		<svelte:element this={as} {id} class="px-2.5 text-xs font-medium wrap-anywhere text-ink-muted">
			{label}
		</svelte:element>
	{/if}
	<ul aria-labelledby={label ? id : undefined} class="flex flex-col gap-0.5">
		{@render children()}
	</ul>
</div>
