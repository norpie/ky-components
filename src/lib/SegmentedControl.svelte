<script lang="ts">
	import { ToggleGroup } from 'bits-ui';
	import { cn } from './cn.js';
	import { getField } from './field.js';
	import type { SegmentedItem } from './types.js';

	interface Props {
		items: SegmentedItem[];
		value: string;
		/** Names the group. Inside a `Field` the field's label and hint name it instead. */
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

	const field = getField();

	// The pressed fill is `surface-selected`, which exists for this: `surface-raised` on
	// `surface-strong` is #1c1c1e on #242326 in the dark scheme, so which segment was pressed
	// was close to unreadable. Tone colours the label on top of that fill.
	const toneOn: Record<NonNullable<SegmentedItem['tone']>, string> = {
		neutral: 'data-[state=on]:text-ink',
		accent: 'data-[state=on]:text-purple-ink',
		buy: 'data-[state=on]:text-green',
		sell: 'data-[state=on]:text-red'
	};

	// bits-ui reports a deselect as '', so its values carry a prefix that tells that from an item
	// whose value is ''. The number keeps them unique when a value is repeated.
	let segments = $derived(
		items.map((item, index) => {
			const repeat = items.slice(0, index).filter((other) => other.value === item.value).length;
			return { item, key: `${repeat}:${item.value}` };
		})
	);

	// bits-ui's own tab stop starts on the first item and is lost when the item holding it is removed.
	let focused = $state<string>();
	let tabStop = $derived(
		(
			segments.find(({ key }) => key === focused) ??
			segments.find(({ item }) => item.value === (value ?? '')) ??
			segments[0]
		)?.key
	);
</script>

<ToggleGroup.Root
	type="single"
	bind:value={
		() => `0:${value ?? ''}`,
		(next) => {
			// A toggle group lets you deselect the pressed item, which for a range or a chart
			// type would leave the view with no answer to what it is showing.
			if (next) value = next.slice(next.indexOf(':') + 1);
		}
	}
	onfocusout={() => (focused = undefined)}
	aria-label={label}
	aria-labelledby={field?.labelledby}
	aria-describedby={field?.describedby}
	class={cn(
		'rounded-control bg-surface-strong',
		size === 'prominent'
			? 'grid auto-cols-fr grid-flow-col gap-1 p-0.75'
			: 'inline-flex gap-0.5 p-0.5',
		className
	)}
>
	{#if field}
		<!-- The field's <label> belongs to the first labelable element inside it. Without this one
		     that is the first segment, which a click on the label presses. -->
		<output hidden></output>
	{/if}
	{#each segments as { item, key } (key)}
		{@const Icon = item.icon}
		<ToggleGroup.Item
			value={key}
			aria-label={Icon ? item.label : undefined}
			class={cn(
				'min-h-8 rounded-control border border-transparent text-ink-muted transition-colors data-[state=on]:border-line-strong data-[state=on]:bg-surface-selected',
				toneOn[item.tone ?? (Icon ? 'accent' : 'neutral')],
				size === 'prominent'
					? 'py-0.5 text-base font-medium wrap-break-word'
					: Icon
						? 'grid w-9 place-items-center'
						: 'px-2.25 py-0.5 text-sm'
			)}
		>
			{#snippet child({ props })}
				<button
					{...props}
					data-value={item.value}
					tabindex={key === tabStop ? 0 : -1}
					onfocus={() => (focused = key)}
				>
					{#if Icon}
						<Icon size={17} weight="light" />
					{:else}
						{item.label}
					{/if}
				</button>
			{/snippet}
		</ToggleGroup.Item>
	{/each}
</ToggleGroup.Root>
