<script lang="ts">
	import { mergeProps, Tooltip } from 'bits-ui';
	import CaretUpDownIcon from 'phosphor-svelte/lib/CaretUpDownIcon';
	import type { Component } from 'svelte';
	import { cn } from './cn.js';
	import { popupMotion } from './overlayMotion.js';
	import { countGrounds, countTones, getSidebar, initial } from './sidebar.js';
	import type { IconProps, SidebarCountTone, SidebarTone } from './types.js';

	interface Props {
		label: string;
		icon?: Component<IconProps>;
		/** Renders a link; without it, a button. */
		href?: string;
		active?: boolean;
		tone?: SidebarTone;
		/** Accessible name where it differs from the visible label. In the rail the label is used. */
		'aria-label'?: string;
		/** Tooltip text in the rail, where it differs from the label. */
		tooltip?: string;
		/** Shown when above zero, or as text when not empty. */
		count?: number | string;
		countTone?: SidebarCountTone;
		onclick?: (event: MouseEvent) => void;
		/** What a menu's trigger puts on its button. With it, the row has a caret. */
		menu?: Record<string, unknown>;
	}

	let {
		label,
		icon: Icon,
		href,
		active = false,
		tone = 'accent',
		'aria-label': ariaLabel,
		tooltip,
		count,
		countTone = 'neutral',
		onclick,
		menu
	}: Props = $props();

	const sidebar = getSidebar();

	let tip = $state(false);

	// Disabling the tooltip doesn't close an open one.
	$effect(() => {
		if (!sidebar.rail) tip = false;
	});

	const activeClass: Record<SidebarTone, string> = {
		accent: 'bg-accent-soft text-accent-ink',
		amber: 'bg-amber-soft text-amber',
		green: 'bg-green-soft text-green',
		red: 'bg-red-soft text-red'
	};

	const rowClass = $derived(
		cn(
			'flex min-h-[var(--touch-size,auto)] w-full min-w-0 items-center gap-2 rounded-control px-2 py-1 text-sm',
			sidebar.rail && 'justify-center',
			active ? activeClass[tone] : 'text-ink-muted hover:bg-surface-strong hover:text-ink',
			menu && 'data-[state=open]:bg-surface-strong data-[state=open]:text-ink',
			!href && 'cursor-pointer'
		)
	);
	const shown = $derived(typeof count === 'string' ? count !== '' : (count ?? 0) > 0);
	const countText = $derived(typeof count === 'number' && count > 999 ? '999+' : String(count));
	const dotClass = $derived(
		cn('absolute -top-0.5 -right-0.5 size-1.5 rounded-full', countGrounds[countTone])
	);
	const name = $derived(
		shown ? `${ariaLabel ?? label}, ${count}` : sidebar.rail ? (ariaLabel ?? label) : ariaLabel
	);
</script>

{#snippet content()}
	{#if Icon}
		<span class="relative shrink-0">
			<Icon size="1.15em" weight="light" />
			{#if shown && sidebar.rail}<span aria-hidden="true" class={dotClass}></span>{/if}
		</span>
	{:else if sidebar.rail || sidebar.icons}
		<!-- The icon's box, kept when expanded so that the labels line up. -->
		<span
			aria-hidden="true"
			class="relative grid size-[1.15em] shrink-0 place-items-center leading-none font-medium"
		>
			{sidebar.rail ? initial(label) : ''}
			{#if shown && sidebar.rail}<span class={dotClass}></span>{/if}
		</span>
	{/if}
	{#if !sidebar.rail}
		<span
			class={cn(
				'flex min-w-0 flex-1 items-center justify-between gap-x-2 text-left',
				typeof count === 'string' && 'flex-wrap'
			)}
		>
			<span class="min-w-0 truncate">{label}</span>
			{#if shown}
				<span
					aria-hidden="true"
					class={cn(
						'text-xs tabular-nums',
						typeof count === 'string' ? 'min-w-0 wrap-anywhere' : 'shrink-0',
						countTone !== 'neutral' && ['font-medium', countTones[countTone]]
					)}
				>
					{countText}
				</span>
			{/if}
		</span>
		{#if menu}
			<CaretUpDownIcon weight="light" aria-hidden="true" class="shrink-0 text-ink-muted" />
		{/if}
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
		<button
			{...mergeProps(props, { onclick }, menu ?? {})}
			type="button"
			class={rowClass}
			aria-label={name}
		>
			{@render content()}
		</button>
	{/if}
{/snippet}

<!-- One element at both widths: a branch for each would drop the focus when the sidebar is collapsed
     or expanded from the keyboard. -->
<Tooltip.Root
	bind:open={() => tip, (next) => (tip = next && sidebar.rail)}
	delayDuration={450}
	disabled={!sidebar.rail}
>
	<Tooltip.Trigger>
		{#snippet child({ props })}
			{@render row(props)}
		{/snippet}
	</Tooltip.Trigger>
	<Tooltip.Portal>
		<Tooltip.Content
			side="right"
			sideOffset={8}
			class={cn(
				'z-70 rounded-panel border border-line-strong bg-surface-strong px-2 py-1.25 text-sm text-ink shadow-panel',
				popupMotion
			)}
		>
			{tooltip ?? label}
			{#if shown}<span class="ml-2 text-ink-muted tabular-nums">{countText}</span>{/if}
		</Tooltip.Content>
	</Tooltip.Portal>
</Tooltip.Root>
