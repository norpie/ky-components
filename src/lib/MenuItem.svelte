<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import { cn } from './cn.js';
	import { menuRow } from './MenuContent.svelte';

	interface Props {
		children: Snippet;
		onSelect?: () => void;
		/** Renders the item as a link, so middle-click and "open in new tab" work. */
		href?: string;
		disabled?: boolean;
		/** The one of several that is in use: in the accent, with a check. */
		current?: boolean;
		/** An item that deletes or destroys. */
		danger?: boolean;
		class?: string;
	}

	let {
		children,
		onSelect,
		href,
		disabled = false,
		current = false,
		danger = false,
		class: className
	}: Props = $props();

	const itemClass = $derived(
		cn(
			menuRow,
			current && !disabled && 'text-accent-ink data-highlighted:text-accent-ink',
			danger &&
				!disabled &&
				'text-red active:bg-red-soft data-highlighted:bg-red-soft data-highlighted:text-red',
			className
		)
	);
</script>

{#snippet content()}
	{@render children()}
	{#if current}
		<span class="ml-auto flex shrink-0 pl-2"><CheckIcon size="1.15em" weight="light" /></span>
	{/if}
{/snippet}

{#if href && !disabled}
	<DropdownMenu.Item
		aria-current={current || undefined}
		onSelect={() => onSelect?.()}
		class={itemClass}
	>
		{#snippet child({ props })}
			<a {...props} {href}>{@render content()}</a>
		{/snippet}
	</DropdownMenu.Item>
{:else}
	<DropdownMenu.Item
		{disabled}
		aria-current={current || undefined}
		onSelect={() => onSelect?.()}
		class={itemClass}
	>
		{@render content()}
	</DropdownMenu.Item>
{/if}
