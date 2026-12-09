<script lang="ts">
	import { Tabs } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import type { TabItem } from './types.js';

	interface Props {
		items: TabItem[];
		value: string;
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
</script>

<!-- bits-ui supplies the roles, aria-controls pairing and arrow-key movement that the
     hand-rolled strips were missing. -->
<Tabs.Root bind:value class={className}>
	<Tabs.List
		aria-label={label}
		class={cn(
			'border-b border-line',
			variant === 'split' ? 'grid grid-cols-2' : 'flex gap-5',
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
				{item.label}
				{#if item.badge !== undefined}
					<span
						class="ml-1 inline-grid min-w-4.25 place-items-center rounded-full bg-surface-strong px-1.25 font-mono text-2xs"
					>
						{item.badge}
					</span>
				{/if}
			</Tabs.Trigger>
		{/each}
	</Tabs.List>
	{@render children()}
</Tabs.Root>
