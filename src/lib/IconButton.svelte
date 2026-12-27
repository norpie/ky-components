<script lang="ts" generics="Href extends string | undefined = undefined">
	import { Tooltip } from 'bits-ui';
	import { onMount, type Component } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { iconButtonClass } from './iconButton.js';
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
		/** Renders a link with the button's look, which then takes the attributes of an `<a>`. */
		href?: Href;
		/**
		 * Shown on the icon when above zero, up to 99+. The full number is in the accessible name and
		 * the tooltip.
		 */
		count?: number;
		/** What is counted. `unread` makes the name "Alerts, 3 unread". */
		countLabel?: string;
		/** `attention` for a count that asks for action, such as items waiting for review. */
		countTone?: SidebarCountTone;
		/** Merged onto the button after the base classes, so a caller's utilities win. */
		class?: string;
		/**
		 * Keep the tooltip open after a click. bits-ui closes it on a trigger click, which
		 * would hide a label that changes in response, such as "Copied".
		 */
		keepTooltipOnClick?: boolean;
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
		href,
		count,
		countLabel,
		countTone = 'neutral',
		class: className,
		keepTooltipOnClick = false,
		tooltipOpen = $bindable(),
		...rest
	}: Props = $props();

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
	const ariaDisabled = $derived(own['aria-disabled']);
	// Off, but not by the native attribute that `disabled:` reads.
	const off = $derived((isLink && disabled) || ariaDisabled === true || ariaDisabled === 'true');
	const classes = $derived(
		cn(
			iconButtonClass({ active, showLabel, size, disabled: off }),
			isLink &&
				'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
			className
		)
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
	<span aria-hidden="true" class={cn('shrink-0', shown && !showLabel && 'relative')}>
		<Icon size={size === 'sm' ? 16 : 19} weight="light" />
		{#if shown && !showLabel}
			<span
				aria-hidden="true"
				class={cn(
					'absolute -top-1.5 left-1/2 min-w-4 rounded-full px-1 text-center font-mono text-2xs leading-4 text-canvas',
					countTone === 'attention' ? 'bg-amber' : 'bg-ink-muted'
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
					countTone === 'attention' && 'font-medium text-amber'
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
	<Tooltip.Trigger {...own as Tooltip.TriggerProps} class={classes} {disabled} aria-label={name}>
		{#snippet child({ props })}
			{#if isLink}
				{@const anchor = linkProps(props) as HTMLAnchorAttributes}
				<a
					{...anchor}
					type={linkType}
					href={disabled ? undefined : href}
					role={disabled ? 'link' : anchor.role}
					aria-disabled={disabled ? 'true' : anchor['aria-disabled']}
					aria-current={(own['aria-current'] as HTMLAnchorAttributes['aria-current']) ??
						(active ? 'page' : undefined)}
					aria-describedby={describedBy(props['aria-describedby'])}
					data-state={own['data-state'] ?? props['data-state']}
					tabindex={disabled ? undefined : anchor.tabindex}
					onclick={disabled ? undefined : anchor.onclick}
				>
					{@render content()}
				</a>
			{:else}
				<button
					{...props}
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
				side="right"
				sideOffset={8}
				class="z-70 rounded-panel border border-line-strong bg-surface-strong px-2 py-1.25 text-sm text-ink shadow-panel"
			>
				{label}
				{#if shown}<span class="ml-2 text-ink-muted tabular-nums">{counted}</span>{/if}
			</Tooltip.Content>
		</Tooltip.Portal>
	{/if}
</Tooltip.Root>
