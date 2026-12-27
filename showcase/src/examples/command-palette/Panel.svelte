<script lang="ts">
	import { Button, CommandPalette, Input, type PaletteItem } from 'ky-components';

	interface Good extends PaletteItem {
		stock: number;
	}

	const goods: Good[] = [
		{ id: 'paper', label: 'Paper reams', stock: 412 },
		{ id: 'chairs', label: 'Office chairs', stock: 36 },
		{ id: 'toner', label: 'Printer toner', stock: 0 }
	];

	let open = $state(false);
	let query = $state('');
	let ordering = $state<Good>();
	let amount = $state('1');

	const groups = $derived([
		{
			label: 'Products',
			items: goods.filter((good) => good.label.toLowerCase().includes(query.trim().toLowerCase()))
		}
	]);

	$effect(() => {
		if (!open) ordering = undefined;
	});

	function select(good: Good): false {
		ordering = good;
		return false;
	}

	function submit(event: SubmitEvent) {
		event.preventDefault();
		open = false;
	}
</script>

<Button onclick={() => (open = true)}>Order a product</Button>

{#snippet row(good: Good)}
	<span class="min-w-0 flex-1 truncate">{good.label}</span>
	<span class="shrink-0 font-mono text-xs text-ink-muted">{good.stock} in stock</span>
{/snippet}

{#snippet panel()}
	<form class="flex flex-col items-start gap-3 p-3.25" onsubmit={submit}>
		<p class="text-sm text-ink">How many of “{ordering?.label}”?</p>
		<Input bind:value={amount} class="w-32" inputmode="numeric" aria-label="Amount" />
		<div class="flex gap-2">
			<Button type="submit">Order</Button>
			<Button variant="ghost" onclick={() => (ordering = undefined)}>Back</Button>
		</div>
	</form>
{/snippet}

<CommandPalette
	bind:open
	bind:query
	{groups}
	{row}
	shortcut={null}
	label="Order a product"
	placeholder="Product"
	onselect={select}
	children={ordering ? panel : undefined}
/>
