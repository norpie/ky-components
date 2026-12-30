<script lang="ts">
	import UserIcon from 'phosphor-svelte/lib/UserIcon';
	import type { Component, Snippet } from 'svelte';
	import { cn } from './cn.js';
	import Menu from './Menu.svelte';
	import MenuSeparator from './MenuSeparator.svelte';
	import Skeleton from './Skeleton.svelte';
	import type { Theme } from './theme.svelte.js';
	import ThemeMenuGroup from './ThemeMenuGroup.svelte';
	import type { IconProps } from './types.js';

	interface Props {
		/** The signed-in account. */
		name?: string | null;
		/** The session isn't known yet: a placeholder stands where the name will be. */
		loading?: boolean;
		/** The trigger's accessible name, before the account's own. */
		label?: string;
		/** Shown in the trigger while there is no name. An empty string shows none. */
		signedOutText?: string;
		/**
		 * `icon` is the icon alone, with no border or fill until it is under the pointer: for a top
		 * bar. The name then heads the menu at every width.
		 */
		variant?: 'button' | 'icon';
		/**
		 * Drawn before the name. With one, the name is hidden below the sm breakpoint and heads the
		 * menu there instead.
		 */
		icon?: Component<IconProps>;
		/**
		 * Replaces what the trigger shows, such as with initials. The name then heads the menu at
		 * every width.
		 */
		trigger?: Snippet;
		/** The host's items, under the theme choice. */
		children?: Snippet;
		/** `ThemeMenuGroup`'s `icons`. */
		themeIcons?: Partial<Record<Theme, Component<IconProps>>>;
		open?: boolean;
		/** Which edge of the trigger the menu lines up with. */
		align?: 'start' | 'center' | 'end';
		/**
		 * On a phone and a touch screen the menu is a sheet at the bottom of the window, headed by the
		 * account's name.
		 */
		sheet?: boolean;
		/** Whether Back closes the sheet. */
		history?: boolean;
		/** Of the sheet's close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
		/** Of the trigger. */
		class?: string;
		contentClass?: string;
	}

	let {
		name,
		loading = false,
		label = 'Account',
		signedOutText = 'Account',
		variant = 'button',
		icon,
		trigger,
		children,
		themeIcons,
		open = $bindable(),
		align = 'end',
		sheet,
		history,
		closeLabel,
		class: className,
		contentClass
	}: Props = $props();

	const account = $derived(loading ? null : name);
	const accessibleName = $derived.by(() => {
		if (loading) return `${label}: loading`;
		if (account) return `${label}: ${account}`;
		if (!headed && signedOutText && signedOutText !== label) return `${label}: ${signedOutText}`;
		return label;
	});
	const iconOnly = $derived(variant === 'icon' && !trigger);
	const Icon = $derived(icon ?? (iconOnly ? UserIcon : undefined));
	const headed = $derived(Boolean(trigger) || iconOnly);
	// With an icon, the icon alone stands for the account on a phone.
	const wide = $derived(Icon ? 'hidden sm:block' : undefined);
</script>

{#snippet shown()}
	{#if trigger}
		{@render trigger()}
	{:else if iconOnly && Icon}
		<Icon size="1.25em" weight="light" />
	{:else}
		{#if Icon}
			<span class="shrink-0 text-ink-muted"><Icon size="1.15em" weight="light" /></span>
		{/if}
		{#if loading}
			<Skeleton class={cn('h-3 w-16', wide)} />
		{:else if account || signedOutText}
			<span class={cn('min-w-0 truncate', wide)}>{account || signedOutText}</span>
		{/if}
		<svg
			viewBox="0 0 12 12"
			class="size-2.5 shrink-0 stroke-ink-muted"
			fill="none"
			stroke-width="1.6"
			aria-hidden="true"
		>
			<path d="M3 4.5 6 7.5 9 4.5" />
		</svg>
	{/if}
{/snippet}

<Menu
	bind:open
	trigger={shown}
	label={accessibleName}
	title={account ?? undefined}
	{align}
	variant={iconOnly ? 'ghost' : 'secondary'}
	square={iconOnly}
	{sheet}
	{history}
	{closeLabel}
	class={cn(iconOnly && 'text-ink-muted hover:text-ink data-[state=open]:text-ink', className)}
	{contentClass}
>
	{#if account && (trigger || Icon)}
		<!-- `w-0 min-w-full` keeps a long name from widening the menu. -->
		<p
			class={cn(
				'w-0 min-w-full px-3 py-1.75 text-sm font-medium wrap-anywhere text-ink in-data-sheet:hidden',
				!headed && 'sm:hidden'
			)}
		>
			{account}
		</p>
		<MenuSeparator class={cn('in-data-sheet:hidden', !headed && 'sm:hidden')} />
	{/if}
	<ThemeMenuGroup icons={themeIcons} />
	{#if children}
		<!-- The host's `{#if}` may draw no item, and the rule would then end the menu. -->
		<MenuSeparator class="last:hidden" />
		{@render children()}
	{/if}
</Menu>
