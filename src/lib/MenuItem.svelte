<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children: Snippet;
		onSelect?: () => void;
		/** Renders the item as a link, so middle-click and "open in new tab" work. */
		href?: string;
		disabled?: boolean;
		class?: string;
	}

	let { children, onSelect, href, disabled = false, class: className }: Props = $props();

	const itemClass = $derived(
		cn(
			'flex cursor-pointer items-center gap-2 rounded-control px-2 py-1.75 text-sm wrap-anywhere text-ink-muted outline-none',
			'data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-highlighted:bg-purple-soft data-highlighted:text-ink',
			className
		)
	);
</script>

{#if href && !disabled}
	<DropdownMenu.Item onSelect={() => onSelect?.()} class={itemClass}>
		{#snippet child({ props })}
			<a {...props} {href}>{@render children()}</a>
		{/snippet}
	</DropdownMenu.Item>
{:else}
	<DropdownMenu.Item {disabled} onSelect={() => onSelect?.()} class={itemClass}>
		{@render children()}
	</DropdownMenu.Item>
{/if}
