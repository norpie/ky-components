<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	type Tone = 'neutral' | 'good' | 'warning' | 'bad';

	interface Props {
		children: Snippet;
		tone?: Tone;
		class?: string;
	}

	let { children, tone = 'neutral', class: className }: Props = $props();

	const tones: Record<Tone, string> = {
		neutral: 'bg-surface-strong text-ink-muted',
		good: 'bg-green-soft text-green',
		warning: 'bg-amber-soft text-amber',
		bad: 'bg-red-soft text-red'
	};
</script>

<span class={cn('inline-flex w-fit rounded-soft px-1.5 py-0.75 text-2xs', tones[tone], className)}>
	{@render children()}
</span>
