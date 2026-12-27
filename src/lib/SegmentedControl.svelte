<script lang="ts">
	import { ToggleGroup } from 'bits-ui';
	import { cn } from './cn.js';
	import { getField } from './field.js';
	import { createMarker } from './marker.svelte.js';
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
	let group = $state<HTMLElement | null>(null);
	const marker = createMarker(() => group, '[data-state="on"]');

	// The pressed fill is `surface-selected`, which exists for this: `surface-raised` on
	// `surface-strong` is #1c1c1e on #242326 in the dark scheme, so which segment was pressed
	// was close to unreadable. Tone colours the label on top of that fill.
	const toneOn: Record<NonNullable<SegmentedItem['tone']>, string> = {
		neutral: 'data-[state=on]:text-ink',
		accent: 'data-[state=on]:text-accent-ink',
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
	bind:ref={group}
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
		'relative rounded-control bg-surface-strong',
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
	{#if marker.box}
		<span
			data-marker
			aria-hidden="true"
			class={cn(
				'pointer-events-none absolute top-0 left-0 rounded-control border border-line-strong bg-surface-selected',
				marker.box.moving &&
					'transition-[translate,width] duration-base ease-move motion-reduce:transition-none'
			)}
			style:width="{marker.box.width}px"
			style:height="{marker.box.height}px"
			style:translate="{marker.box.x}px {marker.box.y}px"
		></span>
	{/if}
	{#each segments as { item, key } (key)}
		{@const Icon = item.icon}
		<ToggleGroup.Item
			value={key}
			aria-label={Icon ? item.label : undefined}
			class={cn(
				// Above the marker, which comes before the items.
				'relative min-h-[max(--spacing(8),var(--touch-size,0px))] rounded-control border border-transparent text-ink-muted transition-[color]',
				!marker.box && 'data-[state=on]:border-line-strong data-[state=on]:bg-surface-selected',
				toneOn[item.tone ?? (Icon ? 'accent' : 'neutral')],
				size === 'prominent'
					? 'py-0.5 text-base font-medium wrap-break-word'
					: Icon
						? 'grid w-[max(--spacing(9),var(--touch-size,0px))] place-items-center'
						: 'px-2.25 py-0.5 text-sm',
				// As wide as a finger at least. A `min-width` would let a long label shrink below its words.
				!Icon &&
					(size === 'prominent'
						? 'before:block before:w-[calc(var(--touch-size,0px)-2px)]'
						: 'before:block before:w-[calc(var(--touch-size,0px)-2*--spacing(2.25)-2px)]')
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
