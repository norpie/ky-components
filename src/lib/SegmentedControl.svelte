<script lang="ts">
	import { ToggleGroup } from 'bits-ui';
	import { cn } from './cn.js';
	import type { SegmentedItem } from './types.js';

	interface Props {
		items: SegmentedItem[];
		value: string;
		label: string;
		/**
		 * `prominent` is the full-width, text-sized form: equal columns, a taller hit area,
		 * and the label at reading size. It is what an order side needs, and it is a size
		 * rather than a second component because the behaviour is identical.
		 */
		size?: 'compact' | 'prominent';
		class?: string;
	}

	let { items, value = $bindable(), label, size = 'compact', class: className }: Props = $props();

	// The pressed fill is `surface-selected`, which exists for this: `surface-raised` on
	// `surface-strong` is #1c1c1e on #242326 in the dark scheme, so which segment was pressed
	// was close to unreadable. Tone colours the label on top of that fill.
	const toneOn: Record<NonNullable<SegmentedItem['tone']>, string> = {
		neutral: 'data-[state=on]:text-ink',
		accent: 'data-[state=on]:text-purple',
		buy: 'data-[state=on]:text-green',
		sell: 'data-[state=on]:text-red'
	};
</script>

<ToggleGroup.Root
	type="single"
	{value}
	onValueChange={(next) => {
		// A toggle group lets you deselect the pressed item, which for a range or a chart
		// type would leave the view with no answer to what it is showing.
		if (next) value = next;
	}}
	aria-label={label}
	class={cn(
		'rounded-soft bg-surface-strong',
		size === 'prominent'
			? 'grid auto-cols-fr grid-flow-col gap-1 p-0.75'
			: 'inline-flex gap-0.5 p-0.5',
		className
	)}
>
	{#each items as item (item.value)}
		{@const Icon = item.icon}
		<ToggleGroup.Item
			value={item.value}
			aria-label={Icon ? item.label : undefined}
			class={cn(
				'rounded-soft border border-transparent text-ink-muted transition-colors data-[state=on]:border-line-strong data-[state=on]:bg-surface-selected',
				toneOn[item.tone ?? (Icon ? 'accent' : 'neutral')],
				size === 'prominent'
					? 'h-8 text-base font-medium'
					: Icon
						? 'grid h-8 w-9 place-items-center'
						: 'h-8 px-2.25 font-mono text-2xs'
			)}
		>
			{#if Icon}
				<Icon size={17} weight="light" />
			{:else}
				{item.label}
			{/if}
		</ToggleGroup.Item>
	{/each}
</ToggleGroup.Root>
