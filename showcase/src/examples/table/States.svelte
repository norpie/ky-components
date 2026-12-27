<script lang="ts">
	import { Button, Checkbox, Table, Td, Th, Tr } from 'ky-components';
	import { tick } from 'svelte';

	const items = [
		{ name: 'Pine planks', change: 2.4, buy: 0.42 },
		{ name: 'Glazed brick', change: -1.1, buy: 1.85 },
		{ name: 'Copper wire', change: 6.8, buy: 3.2 },
		{ name: 'Linen cloth', change: 0, buy: 2.1 },
		{ name: 'Lamp oil', change: -4.2, buy: 5.75 }
	];

	let selected = $state<string[]>(['Copper wire']);
	let linked = $state<string | null>(null);
	let opened = $state('');

	async function goTo(name: string) {
		linked = null;
		await tick();
		linked = name;
	}

	function select(name: string, on: boolean) {
		selected = on ? [...selected, name] : selected.filter((other) => other !== name);
	}

	const tone = (change: number) =>
		change > 0 ? 'text-green' : change < 0 ? 'text-red' : 'text-ink-muted';
</script>

<Button onclick={() => goTo('Linen cloth')}>Go to Linen cloth</Button>

<Table bleed tableLabel="Items" class="mt-3">
	<thead>
		<tr>
			<Th><span class="sr-only top-0 left-0">Select</span></Th>
			<Th>Item</Th>
			<Th align="right">7 days</Th>
			<Th align="right">Buy</Th>
		</tr>
	</thead>
	<tbody>
		{#each items as item (item.name)}
			<Tr pressable selected={selected.includes(item.name)} linked={linked === item.name}>
				<Td class="w-10">
					<Checkbox
						bind:checked={() => selected.includes(item.name), (on) => select(item.name, !!on)}
						aria-label="Select {item.name}"
						class="align-middle"
					/>
				</Td>
				<Td>
					<a
						href="#{item.name}"
						class="text-ink"
						onclick={(event) => {
							event.preventDefault();
							opened = `Opened ${item.name}${event.ctrlKey || event.metaKey ? ' in a new tab' : ''}.`;
						}}
					>
						{item.name}
					</a>
				</Td>
				<Td numeric class={tone(item.change)}>{item.change.toFixed(1)}%</Td>
				<Td numeric>{item.buy.toFixed(2)}</Td>
			</Tr>
		{/each}
	</tbody>
</Table>
<p class="mt-2 text-xs text-ink-muted" role="status">{opened}</p>
