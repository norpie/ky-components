<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Spinner from '../Spinner.svelte';
	import type { IconProps } from '../types.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		children: Snippet;
		icon?: Component<IconProps>;
		/** Something is going on: a spinner takes the icon's place. */
		busy?: boolean;
		class?: string;
	}

	let { children, icon: Icon, busy = false, class: className, ...rest }: Props = $props();
</script>

<div
	{...rest}
	class={cn(
		'flex min-w-0 items-center justify-center gap-1.5 py-2 text-center text-xs text-balance wrap-anywhere text-ink-muted',
		className
	)}
>
	{#if busy}
		<span aria-hidden="true" class="flex shrink-0"><Spinner class="size-3.5" /></span>
	{:else if Icon}
		<span aria-hidden="true" class="flex shrink-0"><Icon size={14} weight="light" /></span>
	{/if}
	<span class="min-w-0">{@render children()}</span>
</div>
