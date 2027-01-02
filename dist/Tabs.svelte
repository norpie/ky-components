<script lang="ts">
	import { Tabs } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import TabLabel from './TabLabel.svelte';
	import TabStrip from './TabStrip.svelte';
	import TabTip from './TabTip.svelte';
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
		/**
		 * Hides the label of every tab that has an icon, which keeps it as its name and shows it in a
		 * tooltip. `'narrow'` does so only while the labelled tabs don't fit the strip. Set either
		 * way, the app needs a `TooltipProvider` above, as for `IconButton`. Use `'narrow'` rather
		 * than switching between `false` and `true` yourself, which loses the keyboard focus.
		 */
		iconOnly?: boolean | 'narrow';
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
		iconOnly = false,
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
	<TabStrip strip={list} {items} {variant} {iconOnly} {listClass}>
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
					{@const bare = strip.iconic && !!item.icon}
					<Tabs.Trigger value={item.value} class={strip.itemClass(!!item.icon)}>
						{#snippet child({ props })}
							<TabTip
								tip={iconOnly !== false && !!item.icon}
								shown={bare}
								label={item.label}
								attributes={{ ...props, tabindex: item.value === tabStop ? 0 : -1 }}
							>
								{#snippet element(attributes)}
									<button {...attributes}>
										<TabLabel
											icon={item.icon}
											label={item.label}
											badge={item.badge}
											collapsible={iconOnly !== false && !!item.icon}
											hidden={bare}
										/>
									</button>
								{/snippet}
							</TabTip>
						{/snippet}
					</Tabs.Trigger>
				{/each}
			</Tabs.List>
		{/snippet}
	</TabStrip>
	{@render children()}
</Tabs.Root>
