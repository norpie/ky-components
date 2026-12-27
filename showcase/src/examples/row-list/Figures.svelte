<script lang="ts">
	import { RowItem, RowList, StatusBadge, TextAction } from 'ky-components';

	const items = [
		{ name: 'Pine planks', trades: '1,284 trades', buy: '0.42', change: 2.4 },
		{ name: 'Glazed brick', trades: '967 trades', buy: '1.85', change: -1.1 },
		{ name: 'Linen cloth', trades: '731 trades', buy: '2.10', change: 0 }
	];

	const tone = (change: number) =>
		change > 0 ? 'text-green' : change < 0 ? 'text-red' : 'text-ink-muted';
</script>

<RowList bleed aria-label="Watched items">
	{#each items as item, at (item.name)}
		<RowItem
			title={item.name}
			href="#{item.name}"
			meta={[item.trades]}
			value={item.buy}
			selected={at === 1}
			pressable
		>
			{#snippet note()}
				<span class={tone(item.change)}>{item.change.toFixed(1)}%</span>
			{/snippet}
		</RowItem>
	{/each}
	<RowItem title="Sand" meta={['Not traded this week']} value="0.08" note="last price">
		{#snippet badge()}<StatusBadge tone="warning">Waiting</StatusBadge>{/snippet}
		{#snippet action()}<TextAction>Remove</TextAction>{/snippet}
	</RowItem>
</RowList>
