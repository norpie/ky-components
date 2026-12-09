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

	let percent = $derived(max === 0 ? 0 : Math.min(100, Math.max(0, (value / max) * 100)));
</script>

<Meter.Root
	{value}
	{max}
	aria-label={label}
	class={cn(
		'h-2.5 overflow-hidden rounded-full border border-line-strong bg-surface-strong p-px',
		className
	)}
>
	<div class="h-full rounded-full bg-ink-muted" style="width: {percent}%"></div>
</Meter.Root>
