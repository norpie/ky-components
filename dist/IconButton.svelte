<script lang="ts" generics="Href extends string | undefined = undefined">
	import { Tooltip } from 'bits-ui';
	import { onMount, type Component } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { whileBusy } from './busy.js';
	import { cn } from './cn.js';
	import { iconButtonLook } from './iconButton.js';
	import { popupMotion } from './overlayMotion.js';
	import Spinner from './Spinner.svelte';
	import { countGrounds, countTones } from './sidebar.js';
	import { getTooltipSide, type TooltipSide } from './tooltipSide.js';
	import type { IconProps, SidebarCountTone } from './types.js';

	// The name and the content come from `label` and `icon`.
	type Taken = 'children' | 'aria-label';

	// Generic over `href` for the same reason as `Button`.
	type Props = {
		label: string;
		icon: Component<IconProps>;
		active?: boolean;
		showLabel?: boolean;
		disabled?: boolean;
		/** `sm` and `md` are as tall as `Button`'s two sizes. */
		size?: 'sm' | 'md' | 'lg';
		/** `overlay` is for a button on a picture or a video. */
		variant?: 'ghost' | 'overlay';
		round?: boolean;
		/**
		 * The action is running: a spinner takes the icon's place and clicks do nothing. The button
		 * keeps its focus, which `disabled` would drop.
		 */
		busy?: boolean;
		/**
		 * Announced while busy. Pass `busy` from the start, as `false`, so that the region that
		 * announces it is already there.
		 */
		busyText?: string;
		/** Renders a link with the button's look, which then takes the attributes of an `<a>`. */
		href?: Href;
		/**
		 * Shown on the icon when above zero, up to 99+. The full number is in the accessible name and
		 * the tooltip.
		 */
		count?: number;
		/** What is counted. `unread` makes the name "Alerts, 3 unread". */
		countLabel?: string;
		/**
		 * `attention` for a count that asks for action, such as items waiting for review, and
		 * `critical` for one that reports a failure.
		 */
		countTone?: SidebarCountTone;
		/** Merged onto the button after the base classes, so a caller's utilities win. */
		class?: string;
		/**
		 * Keep the tooltip open after a click. bits-ui closes it on a trigger click, which
		 * would hide a label that changes in response, such as "Copied".
		 */
		keepTooltipOnClick?: boolean;
		/** Without it, `bottom` in `AppShell`'s top bar and `right` everywhere else. */
		tooltipSide?: TooltipSide;
		/**
		 * Whether the tooltip is showing. Named for the tooltip because an icon button that opens
		 * something says so through `aria-expanded`.
		 */
		tooltipOpen?: boolean;
	} & (Href extends string ? Omit<HTMLAnchorAttributes, Taken> : Omit<HTMLButtonAttributes, Taken>);

	let {
		label,
		icon: Icon,
		active = false,
		showLabel = false,
		disabled = false,
		size = 'lg',
		variant = 'ghost',
		round = false,
		busy,
		busyText = 'Working…',
		href,
		count,
		countLabel,
		countTone = 'neutral',
		class: className,
		keepTooltipOnClick = false,
		tooltipSide,
		tooltipOpen = $bindable(),
		...rest
	}: Props = $props();

	const surroundingSide = getTooltipSide();

	// bits-ui positions the tooltip only when `open` changes, so an initial true is passed
	// after mount.
	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});

	// What a caller, or an outer bits-ui trigger, passed. A cast of `rest` itself is a union too complex
	// for TypeScript, so it goes through `object`.
	const own = $derived<object>(rest) as Record<string, unknown>;

	const isLink = $derived(href !== undefined);
	const oncapture = whileBusy(
		() => busy,
		() => own.onclickcapture
	);
	const ariaDisabled = $derived(own['aria-disabled']);
	// The native attribute would drop the focus that a busy button keeps.
	const unavailable = $derived(disabled && !busy);
	// Off, but not by the native attribute that `disabled:` reads.
	const off = $derived((isLink && disabled) || ariaDisabled === true || ariaDisabled === 'true');
	const classes = $derived(
		cn(iconButtonLook({ active, showLabel, size, variant, round, busy, disabled: off }), className)
	);

	const shown = $derived(count !== undefined && count > 0);
	const countText = $derived(count !== undefined && count > 99 ? '99+' : String(count));
	const counted = $derived(countLabel ? `${count} ${countLabel}` : String(count));
	const name = $derived(shown ? `${label}, ${counted}` : showLabel ? undefined : label);

	// The tooltip's description replaces the caller's in the merged props while it is open.
	function describedBy(merged: unknown) {
		const ids = new Set([own['aria-describedby'], merged].filter(Boolean));
		return ids.size ? [...ids].join(' ') : undefined;
	}

	function linkProps(props: Record<string, unknown>) {
		const copy = { ...props };
		delete copy.disabled;
		return copy;
	}

	// An outer trigger's props carry `type="button"`, which on an anchor names a MIME type.
	const linkType = $derived(own.type === 'button' ? undefined : (own.type as string | undefined));
</script>

{#snippet content()}
	<span aria-hidden="true" class="relative shrink-0">
		<span class={cn('flex', busy && 'opacity-0')}>
			<Icon size={size === 'sm' ? 16 : 19} weight="light" />
		</span>
		{#if busy}
			<span class="absolute inset-0 flex items-center justify-center">
				<Spinner
					class={cn('border-current/40 border-t-current', size === 'sm' ? 'size-3.5' : 'size-4')}
				/>
			</span>
		{/if}
		{#if shown && !showLabel}
			<span
				aria-hidden="true"
				class={cn(
					'absolute -top-1.5 left-1/2 min-w-4 rounded-full px-1 text-center font-mono text-2xs leading-4 text-canvas',
					countGrounds[countTone]
				)}
			>
				{countText}
			</span>
		{/if}
	</span>
	{#if showLabel}
		<span
			class={cn(
				'min-w-0 overflow-hidden font-medium text-ellipsis whitespace-nowrap',
				size === 'lg' ? 'text-base' : 'text-sm'
			)}
		>
			{label}
		</span>
		{#if shown}
			<span
				aria-hidden="true"
				class={cn(
					'ml-auto shrink-0 pl-1 text-xs tabular-nums',
					countTone !== 'neutral' && ['font-medium', countTones[countTone]]
				)}
			>
				{countText}
			</span>
		{/if}
	{/if}
{/snippet}

<Tooltip.Root
	bind:open={() => mounted && (tooltipOpen ?? false), (next) => (tooltipOpen = next)}
	delayDuration={450}
	disableCloseOnTriggerClick={keepTooltipOnClick}
>
	<!-- The `child` snippet gets the caller's attributes merged with the tooltip's, so that another
	     trigger's handlers, id and attachments work beside them. -->
	<Tooltip.Trigger
		{...own as Tooltip.TriggerProps}
		class={classes}
		disabled={unavailable}
		aria-label={name}
	>
		{#snippet child({ props })}
			{#if isLink}
				{@const anchor = linkProps(props) as HTMLAnchorAttributes}
				<a
					{...anchor}
					type={linkType}
					href={unavailable ? undefined : href}
					role={unavailable ? 'link' : anchor.role}
					aria-disabled={busy || unavailable ? 'true' : anchor['aria-disabled']}
					aria-current={(own['aria-current'] as HTMLAnchorAttributes['aria-current']) ??
						(active ? 'page' : undefined)}
					aria-describedby={describedBy(props['aria-describedby'])}
					data-state={own['data-state'] ?? props['data-state']}
					tabindex={unavailable ? undefined : anchor.tabindex}
					onclick={unavailable ? undefined : anchor.onclick}
					onclickcapture={oncapture}
				>
					{@render content()}
				</a>
			{:else}
				{@const button = props as HTMLButtonAttributes}
				<button
					{...button}
					aria-disabled={busy ? 'true' : button['aria-disabled']}
					onclickcapture={oncapture}
					aria-describedby={describedBy(props['aria-describedby'])}
					data-state={own['data-state'] ?? props['data-state']}
				>
					{@render content()}
				</button>
			{/if}
		{/snippet}
	</Tooltip.Trigger>
	{#if !showLabel}
		<!-- With the label rendered beside the icon, a tooltip repeating it is noise. -->
		<Tooltip.Portal>
			<Tooltip.Content
				side={tooltipSide ?? surroundingSide?.() ?? 'right'}
				sideOffset={8}
				class={cn(
					'z-70 rounded-panel border border-line-strong bg-surface-strong px-2 py-1.25 text-sm text-ink shadow-panel',
					popupMotion
				)}
			>
				{label}
				{#if shown}<span class="ml-2 text-ink-muted tabular-nums">{counted}</span>{/if}
			</Tooltip.Content>
		</Tooltip.Portal>
	{/if}
</Tooltip.Root>{#if busy !== undefined}
	<span role="status" class="sr-only top-0 left-0">{busy ? busyText : ''}</span>
{/if}
