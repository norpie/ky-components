<script lang="ts">
	import { mergeProps, Tooltip } from 'bits-ui';
	import type { Component } from 'svelte';
	import { cn } from './cn.js';
	import { getSidebar } from './sidebar.js';
	import type { IconProps } from './types.js';

	interface Props {
		label: string;
		icon: Component<IconProps>;
		/** Renders a link; without it, a button. */
		href?: string;
		active?: boolean;
		/** Accessible name where it differs from the visible label. In the rail the label is used. */
		'aria-label'?: string;
		/** Tooltip text in the rail, where it differs from the label. */
		tooltip?: string;
		onclick?: (event: MouseEvent) => void;
	}

	let {
		label,
		icon: Icon,
		href,
		active = false,
		'aria-label': ariaLabel,
		tooltip,
		onclick
	}: Props = $props();

	const sidebar = getSidebar();

	const rowClass = $derived(
		cn(
			'flex w-full min-w-0 items-center gap-2 rounded-control px-2 py-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple',
			sidebar.rail && 'justify-center',
			active
				? 'bg-purple-soft text-purple-ink'
				: 'text-ink-muted hover:bg-surface-strong hover:text-ink',
			!href && 'cursor-pointer'
		)
	);
	const name = $derived(sidebar.rail ? (ariaLabel ?? label) : ariaLabel);
</script>

{#snippet content()}
	<span class="shrink-0"><Icon size="1.15em" weight="light" /></span>
	{#if !sidebar.rail}
		<span class="min-w-0 truncate">{label}</span>
	{/if}
{/snippet}

{#snippet row(props: Record<string, unknown>)}
	{#if href}
		<!-- The tooltip trigger's props carry `type="button"`, which on an anchor names a MIME type. -->
		<a
			{...mergeProps(props, { onclick })}
			type={undefined}
			{href}
			class={rowClass}
			aria-label={name}
			aria-current={active ? 'page' : undefined}
		>
			{@render content()}
		</a>
	{:else}
		<button {...mergeProps(props, { onclick })} type="button" class={rowClass} aria-label={name}>
			{@render content()}
		</button>
	{/if}
{/snippet}

{#if sidebar.rail}
	<Tooltip.Root delayDuration={450}>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				{@render row(props)}
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Portal>
			<Tooltip.Content
				side="right"
				sideOffset={8}
				class="z-70 rounded-panel border border-line-strong bg-surface-strong px-2 py-1.25 text-sm text-ink shadow-panel"
			>
				{tooltip ?? label}
			</Tooltip.Content>
		</Tooltip.Portal>
	</Tooltip.Root>
{:else}
	{@render row({})}
{/if}
