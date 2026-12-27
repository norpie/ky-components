<script lang="ts">
	import { Donut, seriesColour, type Slice } from 'ky-components/charts';

	const slices: Slice[] = [
		{ id: 'fiction', label: 'Fiction', value: 4120 },
		{ id: 'history', label: 'History', value: 2380 },
		{ id: 'science', label: 'Science', value: 1710 },
		{ id: 'children', label: 'Children', value: 1290 },
		{ id: 'maps', label: 'Maps', value: 340 }
	];
	const total = slices.reduce((sum, slice) => sum + slice.value, 0);
	const format = (value: number) => `${value.toLocaleString('en')} books`;

	let hovered = $state<string | null>(null);
</script>

<div class="flex flex-wrap items-center justify-center gap-6">
	<Donut {slices} label="Books on loan by section" {format} bind:hovered class="size-48">
		{#snippet centre()}
			<span class="font-mono text-lg font-semibold tabular-nums">{total.toLocaleString('en')}</span>
			<span class="text-2xs text-ink-muted">on loan</span>
		{/snippet}
	</Donut>
	<ul class="min-w-40 text-sm">
		{#each slices as slice, i (slice.id)}
			<li
				class={[
					'flex items-center gap-2 rounded-control px-2 py-1',
					hovered === slice.id && 'bg-surface-hover'
				]}
				onpointerenter={() => (hovered = slice.id)}
				onpointerleave={() => (hovered = null)}
			>
				<span
					aria-hidden="true"
					class="size-2 rounded-full forced-color-adjust-none"
					style:background={seriesColour(i)}
				></span>
				<span class="grow">{slice.label}</span>
				<span class="pl-3 font-mono tabular-nums">{slice.value.toLocaleString('en')}</span>
			</li>
		{/each}
	</ul>
</div>
