<script lang="ts">
	import { Combobox, Field, type ChoiceItem } from 'ky-components';

	const catalogue: ChoiceItem[] = [
		{ value: 'bolts', label: 'Steel bolts' },
		{ value: 'wire', label: 'Copper wire' },
		{ value: 'pumps', label: 'Hydraulic pumps' },
		{ value: 'fittings', label: 'Brass fittings' },
		{ value: 'hinges', label: 'Steel hinges' },
		{ value: 'cable', label: 'Copper cable' }
	];

	let items = $state<ChoiceItem[]>([]);
	let value = $state('');
	let loading = $state(false);
	let loadError = $state<string | null>(null);

	let timer: ReturnType<typeof setTimeout> | undefined;
	let latest = 0;

	function search(text: string) {
		clearTimeout(timer);
		const id = ++latest;
		loadError = null;
		loading = true;
		timer = setTimeout(async () => {
			try {
				const found = await fakeRequest(text);
				if (id !== latest) return;
				items = found;
			} catch (e) {
				if (id !== latest) return;
				loadError = e instanceof Error ? e.message : 'The search failed.';
			} finally {
				if (id === latest) loading = false;
			}
		}, 250);
	}

	function fakeRequest(text: string): Promise<ChoiceItem[]> {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				if (text.toLowerCase().includes('fail')) reject(new Error('The search failed. Try again.'));
				else
					resolve(
						catalogue.filter((item) => item.label.toLowerCase().includes(text.trim().toLowerCase()))
					);
			}, 600);
		});
	}
</script>

<div class="flex max-w-72 flex-col gap-3">
	<Field label="Item">
		<Combobox
			{items}
			bind:value
			filter={false}
			onsearch={search}
			{loading}
			{loadError}
			placeholder="Search the catalogue"
			empty="No item found."
		/>
	</Field>
	<p class="text-xs text-ink-muted">
		Selected: {value || '(none)'}. Results arrive after about a second; typing "fail" makes the
		search fail.
	</p>
</div>
