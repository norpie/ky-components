<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** The text, such as "No records match". */
		children: Snippet;
		/** A button or link under the text. */
		action?: Snippet;
	}

	let { children, action, class: className, ...rest }: Props = $props();
</script>

<div
	{...rest}
	class={cn('flex flex-col items-center gap-3 p-6 text-center text-sm text-ink-muted', className)}
>
	<p class="max-w-full wrap-anywhere">{@render children()}</p>
	{#if action}{@render action()}{/if}
</div>
