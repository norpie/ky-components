<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import { cn } from './cn.js';
	import { menuRow } from './MenuContent.svelte';
	import { findSidebar } from './sidebar.js';

	interface Props {
		children: Snippet;
		onSelect?: () => void;
		/** Renders the item as a link, so middle-click and "open in new tab" work. */
		href?: string;
		disabled?: boolean;
		/** The one of several that is in use: with a check in the accent. */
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

	const sidebar = findSidebar();

	const itemClass = $derived(
		cn(
			menuRow,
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
		<span class={cn('ml-auto flex shrink-0 pl-2', !disabled && 'text-accent-ink')}>
			<CheckIcon size="1.15em" weight="light" />
		</span>
	{/if}
{/snippet}

{#if href && !disabled}
	<DropdownMenu.Item
		aria-current={current || undefined}
		onSelect={() => {
			onSelect?.();
			// A phone's drawer would stay open over the page that the link leads to.
			sidebar?.close();
		}}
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
