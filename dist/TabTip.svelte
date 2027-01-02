<!-- The tooltip of a tab of `Tabs` and of `LinkTabs` that can lose its label. -->
<script lang="ts">
	import { Tooltip } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { popupMotion } from './overlayMotion.js';
	import { getTooltipSide } from './tooltipSide.js';

	type Attributes = Record<string, unknown>;

	interface Props {
		/** Whether this tab can have a tooltip at all, which needs a `TooltipProvider`. */
		tip: boolean;
		/** Whether its label is hidden now. The element stays the same one either way. */
		shown: boolean;
		label: string;
		attributes: Attributes;
		element: Snippet<[Attributes]>;
	}

	let { tip, shown, label, attributes, element }: Props = $props();

	const surroundingSide = getTooltipSide();

	// What the tooltip's trigger would set or overwrite on a tab: its state, which the strip's
	// marker reads, and the marks that arrow keys skip a tab by.
	const own = ['data-state', 'data-disabled', 'disabled', 'type', 'tabindex'];

	function asTab(merged: Attributes) {
		const result = { ...merged };
		for (const key of own) {
			if (key in attributes) result[key] = attributes[key];
			else delete result[key];
		}
		return result;
	}
</script>

{#if tip}
	<Tooltip.Root delayDuration={450} disabled={!shown}>
		<Tooltip.Trigger {...attributes as Tooltip.TriggerProps}>
			{#snippet child({ props })}
				{@render element(asTab(props))}
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Portal>
			<!-- Beside the strip it would cover the neighbouring tabs. -->
			<Tooltip.Content
				side={surroundingSide?.() === 'bottom' ? 'bottom' : 'top'}
				sideOffset={4}
				class={cn(
					'z-70 rounded-panel border border-line-strong bg-surface-strong px-2 py-1.25 text-sm text-ink shadow-panel',
					popupMotion
				)}
			>
				{label}
			</Tooltip.Content>
		</Tooltip.Portal>
	</Tooltip.Root>
{:else}
	{@render element(attributes)}
{/if}
