<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		value: string;
		children: Snippet;
		disabled?: boolean;
		class?: string;
	}

	// Renamed on the way in: the snippet below is also called `children`, and inside it the
	// prop would be the one shadowed.
	let { value, children: label, disabled = false, class: className }: Props = $props();
</script>

<DropdownMenu.RadioItem
	{value}
	{disabled}
	class={cn(
		'flex cursor-pointer items-center gap-2 rounded-control px-2 py-1.75 text-sm wrap-anywhere text-ink-muted outline-none',
		'data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-highlighted:bg-accent-soft data-highlighted:text-ink not-data-disabled:data-[state=checked]:text-ink',
		className
	)}
>
	{#snippet children({ checked })}
		<!-- Drawn here for the same reason `Select` draws its caret: this package depends on no
		     icon set, and the space is held whether or not the tick is in it so the labels line
		     up. -->
		<svg
			viewBox="0 0 12 12"
			class="size-3 shrink-0 stroke-ink"
			class:invisible={!checked}
			fill="none"
			stroke-width="1.6"
			aria-hidden="true"
		>
			<path d="M2.5 6.25 5 8.75 9.5 3.75" />
		</svg>
		<span class="min-w-0">{@render label()}</span>
	{/snippet}
</DropdownMenu.RadioItem>
