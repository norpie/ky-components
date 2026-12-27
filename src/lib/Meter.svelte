<script lang="ts">
	import { Meter } from 'bits-ui';
	import { cn } from './cn.js';

	interface Props {
		value: number;
		max?: number;
		/** Named for assistive technology; the visible caption sits beside the track. */
		label: string;
		class?: string;
	}

	let { value, max = 100, label, class: className }: Props = $props();

	// A figure the host's data lacks arrives as null, undefined or NaN whatever the types say,
	// and is drawn as an empty track.
	let shown = $derived(max > 0 && max < Infinity ? Math.min(max, Math.max(0, value || 0)) : 0);
	let percent = $derived(shown > 0 ? (shown / max) * 100 : 0);
</script>

<Meter.Root
	value={shown}
	max={max >= 0 ? max : undefined}
	aria-label={label}
	class={cn(
		'h-2.5 overflow-hidden rounded-full border border-line-strong bg-surface-strong p-px',
		className
	)}
>
	<div
		class="h-full rounded-full bg-ink-muted transition-[width] duration-base ease-move forced-colors:bg-[Highlight]"
		style="width: {percent}%"
	></div>
</Meter.Root>
