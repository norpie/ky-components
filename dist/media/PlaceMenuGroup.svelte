<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** The group's heading, which also names its list. */
		label?: string;
		/** A few words at the other end of the heading's line. */
		note?: string;
		/** `PlaceMenuItem`s. */
		children: Snippet;
	}

	let { label, note, children, class: className, ...rest }: Props = $props();

	const id = $props.id();
</script>

<div {...rest} class={cn('break-inside-avoid', className)}>
	{#if label || note}
		<p class="flex items-baseline justify-between gap-3 px-2 pb-1 text-xs text-ink-muted">
			<span id="{id}-label" class="min-w-0 truncate font-medium">{label}</span>
			{#if note}<span id="{id}-note" class="shrink-0">{note}</span>{/if}
		</p>
	{/if}
	<ul
		aria-labelledby={label ? `${id}-label` : undefined}
		aria-describedby={note ? `${id}-note` : undefined}
	>
		{@render children()}
	</ul>
</div>
