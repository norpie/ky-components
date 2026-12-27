<script lang="ts">
	import {
		Button,
		Checkbox,
		load,
		LoadState,
		Select,
		StatusBadge,
		Table,
		Td,
		Th
	} from 'ky-components';
	import { untrack } from 'svelte';

	const behaviours = [
		{ value: 'quick', label: 'Answers quickly' },
		{ value: 'slow', label: 'Answers slowly' },
		{ value: 'error', label: 'Fails' },
		{ value: 'limit', label: 'Refuses with 429' },
		{ value: 'late', label: 'Answers out of order' }
	];
	let behaviour = $state('quick');
	let polling = $state(false);
	let site = $state('North yard');

	interface Entry {
		id: number;
		what: string;
		outcome: 'waiting' | 'answered' | 'refused' | 'aborted' | 'late, ignored';
	}
	let log = $state<Entry[]>([]);
	let reads = 0;

	// The fake server. `load` tracks what `read` reads, so the log and the controls stay out of it.
	function ask(name: string, signal: AbortSignal) {
		return untrack(() => {
			const id = ++reads;
			const kind = behaviour;
			log = [{ id, what: name, outcome: 'waiting' } as const, ...log].slice(0, 6);
			const note = (outcome: Entry['outcome']) => {
				log = log.map((entry) => (entry.id === id ? { ...entry, outcome } : entry));
			};
			const wait = kind === 'slow' ? 2500 : kind === 'late' ? (id % 2 ? 3000 : 300) : 400;

			return new Promise<{ name: string; count: number }[]>((resolve, reject) => {
				let pending = true;
				const timer = setTimeout(() => {
					pending = false;
					if (signal.aborted) note('late, ignored');
					else note(kind === 'error' || kind === 'limit' ? 'refused' : 'answered');
					if (kind === 'error') reject({ status: 500, message: 'The stock service is down.' });
					else if (kind === 'limit')
						reject({ status: 429, message: 'Too many reads of the stock.', retryAfter: 8 });
					else
						resolve([
							{ name: 'Granite tiles', count: 40 + id },
							{ name: 'Pine beams', count: 12 + (id % 5) },
							{ name: 'Copper pipe', count: 230 - id }
						]);
				}, wait);
				// A server that answers out of order can't be called back.
				signal.addEventListener('abort', () => {
					// `load` also aborts a finished read's signal when the next one starts.
					if (kind === 'late' || !pending) return;
					clearTimeout(timer);
					note('aborted');
				});
			});
		});
	}

	const stock = load((signal) => ask(site, signal), { every: () => (polling ? 3000 : null) });
</script>

<div class="flex flex-wrap items-center gap-x-4 gap-y-3">
	<Select items={behaviours} bind:value={behaviour} label="The server" class="w-56" />
	<Checkbox bind:checked={polling} label="Poll every 3 seconds" />
</div>
<div class="mt-3 flex flex-wrap gap-2">
	<Button onclick={() => stock.reload()}>Reload</Button>
	<Button onclick={() => (site = site === 'North yard' ? 'South yard' : 'North yard')}>
		Switch yard
	</Button>
	<Button
		disabled={stock.data === null}
		onclick={() => stock.set([{ name: 'Granite tiles, just saved', count: 1 }])}
	>
		Save
	</Button>
</div>

<div class="mt-4 rounded-panel border border-line">
	<p
		class="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2 text-xs text-ink-muted"
	>
		<span class="font-medium text-ink">{site}</span>
		<span>
			phase <code class="font-mono">{stock.phase}</code>
		</span>
		{#if stock.stale}<StatusBadge tone="warning">stale</StatusBadge>{/if}
		{#if stock.stale}<span class="min-w-0 wrap-anywhere text-red">{stock.failure}</span>{/if}
	</p>
	<div class="min-h-32">
		<LoadState
			state={stock.phase}
			refreshing={stock.data !== null}
			onretry={() => stock.reload()}
			texts={stock.failure ? { failed: stock.failure, limited: stock.failure } : undefined}
			as="h4"
		>
			<Table tableLabel="Stock at {site}" resizable={false}>
				<thead>
					<tr><Th>Item</Th><Th align="right">In stock</Th></tr>
				</thead>
				<tbody>
					{#each stock.data ?? [] as item (item.name)}
						<tr><Td>{item.name}</Td><Td numeric>{item.count}</Td></tr>
					{/each}
				</tbody>
			</Table>
		</LoadState>
	</div>
</div>

<ol class="mt-3 min-h-28 font-mono text-xs text-ink-muted" aria-label="Reads, newest first">
	{#each log as entry (entry.id)}
		<li>
			read {entry.id} of {entry.what}:
			<span class="text-ink">{entry.outcome}</span>
		</li>
	{/each}
</ol>
