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

	const dots: Record<Tone, string> = {
		neutral: 'before:bg-ink-muted',
		good: 'before:bg-green',
		warning: 'before:bg-amber',
		bad: 'before:bg-red'
	};
</script>

<span
	class={cn(
		"inline-block w-fit text-xs text-ink before:mr-1.5 before:inline-block before:size-1.5 before:rounded-full before:align-middle before:content-[''] forced-colors:before:bg-[CanvasText]",
		dots[tone],
		className
	)}
>
	{@render children()}
</span>
