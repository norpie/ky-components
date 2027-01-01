<script lang="ts">
	import { Tabs } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import TabStrip from './TabStrip.svelte';
	import type { TabItem } from './types.js';

	interface Props {
		items: TabItem[];
		/** The current tab's `value`. While it matches no item, no tab is current. */
		value?: string;
		/**
		 * `split` divides the strip evenly; `inline` packs tabs from the left, and scrolls while they
		 * don't fit.
		 */
		variant?: 'split' | 'inline';
		label: string;
		/** One TabPanel per item. Panels live inside the root so bits-ui can pair them. */
		children: Snippet;
		class?: string;
		listClass?: string;
	}

	let {
		items,
		value = $bindable(),
		variant = 'inline',
		label,
		children,
		class: className,
		listClass
	}: Props = $props();

	const current = $derived(value ?? '');
	// bits-ui takes every tab out of the Tab order when none is current.
	const tabStop = $derived(
		items.some((item) => item.value === current) ? current : items[0]?.value
	);

	let list = $state<HTMLElement | null>(null);
</script>

<!-- bits-ui supplies the roles, aria-controls pairing and arrow-key movement that the
     hand-rolled strips were missing. -->
<Tabs.Root bind:value={() => current, (next) => (value = next)} class={className}>
	<TabStrip strip={list} {items} {variant} {listClass}>
		{#snippet children(strip)}
			<Tabs.List
				bind:ref={list}
				aria-label={label}
				onscroll={strip.onscroll}
				tabindex={strip.scrolls ? -1 : undefined}
				style={strip.style}
				class={strip.class}
			>
				{@render strip.marker()}
				{#each items as item (item.value)}
					<Tabs.Trigger value={item.value} class={strip.itemClass}>
						{#snippet child({ props })}
							<button {...props} tabindex={item.value === tabStop ? 0 : -1}>
								{item.label}
								{#if item.badge !== undefined}
									<span class="ml-1.5 text-xs text-ink-muted tabular-nums">
										{item.badge}
									</span>
								{/if}
							</button>
						{/snippet}
					</Tabs.Trigger>
				{/each}
			</Tabs.List>
		{/snippet}
	</TabStrip>
	{@render children()}
</Tabs.Root>
