<script lang="ts">
	import { Alert, Checkbox, load, LoadState, SegmentedControl } from 'ky-components';
	import { untrack } from 'svelte';

	const sorts = [
		{ value: 'name', label: 'By name' },
		{ value: 'count', label: 'By count' }
	];
	const policies = [
		{ value: 'polls', label: 'polls' },
		{ value: 'always', label: 'always' },
		{ value: 'never', label: 'never' }
	];
	let sort = $state('name');
	let policy = $state('polls');
	let down = $state(false);

	const items = [
		{ name: 'Pine beams', count: 14 },
		{ name: 'Copper pipe', count: 229 },
		{ name: 'Granite tiles', count: 41 }
	];

	function ask(by: string, signal: AbortSignal) {
		const fails = untrack(() => down);
		return new Promise<typeof items>((resolve, reject) => {
			const timer = setTimeout(() => {
				if (fails) reject({ status: 503, message: 'The server is restarting.' });
				else
					resolve(
						[...items].sort((a, b) =>
							by === 'name' ? a.name.localeCompare(b.name) : b.count - a.count
						)
					);
			}, 600);
			signal.addEventListener('abort', () => clearTimeout(timer));
		});
	}

	const stock = load((signal) => ask(sort, signal), {
		keep: true,
		every: 3000,
		get keepStale() {
			return policy as 'polls' | 'always' | 'never';
		}
	});
</script>

<div class="flex flex-wrap items-center gap-x-4 gap-y-3">
	<SegmentedControl items={sorts} bind:value={sort} label="Order" />
	<span class="flex items-center gap-2 text-sm text-ink-muted">
		Keep old data after
		<SegmentedControl items={policies} bind:value={policy} label="keepStale" />
	</span>
	<Checkbox bind:checked={down} label="The server is down" />
</div>

<Alert
	tone="warning"
	class="mt-3"
	message={stock.stale ? `Showing the last answer. ${stock.failure ?? ''}` : null}
/>

<div class="mt-3 min-h-32 rounded-panel border border-line">
	<LoadState
		state={stock.phase}
		refreshing={stock.data !== null}
		onretry={() => stock.reload()}
		as="h4"
	>
		<ul class="px-4 py-2 text-sm text-ink">
			{#each stock.data ?? [] as item (item.name)}
				<li class="flex justify-between gap-4 py-1">
					<span class="min-w-0 wrap-anywhere">{item.name}</span>
					<span class="font-mono">{item.count}</span>
				</li>
			{/each}
		</ul>
	</LoadState>
</div>
