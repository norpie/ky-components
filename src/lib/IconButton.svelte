<script lang="ts">
	import { Tooltip } from 'bits-ui';
	import { onMount, type Component } from 'svelte';
	import { cn } from './cn.js';
	import { iconButtonClass } from './iconButton.js';
	import type { IconProps } from './types.js';

	interface Props {
		label: string;
		icon: Component<IconProps>;
		active?: boolean;
		showLabel?: boolean;
		disabled?: boolean;
		/** For a button that opens or closes something, such as the rail's own collapse. */
		'aria-expanded'?: boolean;
		onclick?: (event: MouseEvent) => void;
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
	}

	let {
		label,
		icon: Icon,
		active = false,
		showLabel = false,
		disabled = false,
		'aria-expanded': ariaExpanded,
		onclick,
		class: className,
		keepTooltipOnClick = false,
		tooltipOpen = $bindable()
	}: Props = $props();

	// bits-ui positions the tooltip only when `open` changes, so an initial true is passed
	// after mount.
	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});
</script>

<Tooltip.Root
	bind:open={() => mounted && (tooltipOpen ?? false), (next) => (tooltipOpen = next)}
	delayDuration={450}
	disableCloseOnTriggerClick={keepTooltipOnClick}
>
	<Tooltip.Trigger
		class={cn(iconButtonClass({ active, showLabel }), className)}
		{disabled}
		{onclick}
		aria-expanded={ariaExpanded}
		aria-label={showLabel ? undefined : label}
	>
		<span class="shrink-0"><Icon size={19} weight="light" /></span>
		{#if showLabel}
			<span class="min-w-0 overflow-hidden text-base font-medium text-ellipsis whitespace-nowrap">
				{label}
			</span>
		{/if}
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
			</Tooltip.Content>
		</Tooltip.Portal>
	{/if}
</Tooltip.Root>
