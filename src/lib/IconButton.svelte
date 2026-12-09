<script lang="ts">
	import { Tooltip } from 'bits-ui';
	import type { Component } from 'svelte';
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
	}

	let {
		label,
		icon: Icon,
		active = false,
		showLabel = false,
		disabled = false,
		'aria-expanded': ariaExpanded,
		onclick
	}: Props = $props();
</script>

<Tooltip.Root delayDuration={450}>
	<Tooltip.Trigger
		class={iconButtonClass({ active, showLabel })}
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
