<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import { cn } from './cn.js';
	import { menuRow } from './MenuContent.svelte';
	import { findSidebar } from './sidebar.js';

	type Rest = Omit<HTMLAttributes<HTMLElement>, 'children' | 'class' | 'role' | 'tabindex'> &
		Pick<HTMLAnchorAttributes, 'target' | 'rel' | 'download'>;

	/**
	 * Other attributes go on the item, or on the `<a>` of a link. An `onclick` runs before `onSelect`,
	 * and its `preventDefault()` skips that, keeps the menu open and stops a link from being followed.
	 * A disabled item runs no handlers for a press or a key.
	 */
	interface Props extends Rest {
		children: Snippet;
		onSelect?: () => void;
		/** Renders the item as a link, so middle-click and "open in new tab" work. */
		href?: string;
		disabled?: boolean;
		/**
		 * The one of several that is in use: with a check in the accent. Sets `aria-current` to true,
		 * unless you give it a value such as `page`.
		 */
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
		class: className,
		'aria-current': ariaCurrent,
		...rest
	}: Props = $props();

	// bits-ui's own type for these is a union that TypeScript can't work out a spread for.
	const attributes = $derived.by(() => {
		const copy: Record<string, unknown> = { ...rest };
		if (!disabled) return copy;
		// bits-ui's item is no button, so the browser still gives it these.
		for (const name in copy) {
			if (/^on(.*click|mouse(down|up)|pointer(down|up)|touch|key)/.test(name)) delete copy[name];
		}
		return copy;
	});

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
		{...attributes}
		aria-current={ariaCurrent ?? (current || undefined)}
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
		{...attributes}
		{disabled}
		aria-current={ariaCurrent ?? (current || undefined)}
		onSelect={() => onSelect?.()}
		class={itemClass}
	>
		{@render content()}
	</DropdownMenu.Item>
{/if}
