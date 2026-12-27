<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { menuRow } from './MenuContent.svelte';

	interface Props {
		children: Snippet;
		onSelect?: () => void;
		/** Renders the item as a link, so middle-click and "open in new tab" work. */
		href?: string;
		disabled?: boolean;
		class?: string;
	}

	let { children, onSelect, href, disabled = false, class: className }: Props = $props();

	const itemClass = $derived(cn(menuRow, className));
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
