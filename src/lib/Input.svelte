<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLInputAttributes {
		value?: string;
	}

	let { value = $bindable(''), class: className, ...rest }: Props = $props();
</script>

<input
	bind:value
	class={cn(
		'h-9 w-full rounded-soft border border-line bg-surface-raised px-2.25 font-mono text-sm text-ink tabular-nums placeholder:text-ink-muted',
		'read-only:not-disabled:border-dashed read-only:not-disabled:bg-surface disabled:cursor-not-allowed disabled:bg-surface-strong disabled:text-ink-faint',
		className
	)}
	{...rest}
/>
