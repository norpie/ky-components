<script lang="ts">
	import { Tabs } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import type { TabItem } from './types.js';

	interface Props {
		items: TabItem[];
		/** The current tab's `value`. While it matches no item, no tab is current. */
		value?: string;
		/** `split` divides the strip evenly; `inline` packs tabs from the left. */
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
</script>

<!-- bits-ui supplies the roles, aria-controls pairing and arrow-key movement that the
     hand-rolled strips were missing. -->
<Tabs.Root bind:value={() => current, (next) => (value = next)} class={className}>
	<Tabs.List
		aria-label={label}
		class={cn(
			'border-b border-line',
			variant === 'split' ? 'grid auto-cols-fr grid-flow-col' : 'flex gap-5',
			listClass
		)}
	>
		{#each items as item (item.value)}
			<Tabs.Trigger
				value={item.value}
				class={cn(
					'border-b-2 border-transparent text-sm text-ink-muted transition-colors data-[state=active]:border-purple data-[state=active]:text-ink',
					variant === 'split' ? 'h-11' : 'pt-3.5 pb-2.5'
				)}
			>
				{#snippet child({ props })}
					<button {...props} tabindex={item.value === tabStop ? 0 : -1}>
						{item.label}
						{#if item.badge !== undefined}
							<span
								class="ml-1 inline-grid min-w-4.25 place-items-center rounded-full bg-surface-strong px-1.25 font-mono text-2xs"
							>
								{item.badge}
							</span>
						{/if}
					</button>
				{/snippet}
			</Tabs.Trigger>
		{/each}
	</Tabs.List>
	{@render children()}
</Tabs.Root>
