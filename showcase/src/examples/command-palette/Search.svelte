<script lang="ts">
	import { Button, CommandPalette, createSearch } from 'ky-components';

	const goods = ['Paper reams', 'Paper clips', 'Parcel tape', 'Desk lamps', 'Padded envelopes'];
	const suppliers = ['Parkside Stationery', 'Lamplight Electric', 'Palmer and Sons'];

	let open = $state(false);

	function after<T>(ms: number, signal: AbortSignal, answer: () => T) {
		return new Promise<T>((resolve, reject) => {
			const timer = setTimeout(() => {
				try {
					resolve(answer());
				} catch (error) {
					reject(error);
				}
			}, ms);
			signal.addEventListener('abort', () => clearTimeout(timer));
		});
	}

	function matching(names: string[], query: string) {
		if (query === 'fail') throw new Error('fail');
		return names
			.filter((name) => name.toLowerCase().includes(query.toLowerCase()))
			.map((name) => ({ id: name, label: name }));
	}

	const good = createSearch((query, signal) => after(600, signal, () => matching(goods, query)));
	const supplier = createSearch((query, signal) =>
		after(1800, signal, () => matching(suppliers, query))
	);

	// One box feeds both searches.
	let query = $state('');
	$effect(() => {
		good.query = query;
		supplier.query = query;
	});

	function group(label: string, search: typeof good) {
		let note: string | undefined;
		if (search.error) note = `Could not search ${label.toLowerCase()}.`;
		else if (search.loading) note = 'Searching…';
		return { label, items: query.trim() ? (search.results ?? []) : [], note };
	}
</script>

<Button onclick={() => (open = true)}>Search the store</Button>

<CommandPalette
	bind:open
	bind:query
	shortcut={null}
	label="Search the store"
	placeholder="Product or supplier"
	hint="Try “pa” or “lamp”."
	loading={good.loading || supplier.loading}
	groups={[group('Products', good), group('Suppliers', supplier)]}
/>
