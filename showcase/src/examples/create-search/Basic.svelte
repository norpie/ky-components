<script lang="ts">
	import { Alert, createSearch, Input, Spinner } from 'ky-components';

	const goods = [
		'Granite tiles',
		'Granite setts',
		'Pine beams',
		'Pine boards',
		'Copper pipe',
		'Copper wire',
		'Gravel',
		'Glass panes'
	];

	// A search that takes a while, and fails when asked about "fail".
	const search = createSearch((query, signal) => {
		return new Promise<string[]>((resolve, reject) => {
			const timer = setTimeout(() => {
				if (query === 'fail') reject(new Error('The search failed.'));
				else resolve(goods.filter((name) => name.toLowerCase().includes(query.toLowerCase())));
			}, 500);
			signal.addEventListener('abort', () => clearTimeout(timer));
		});
	});

	function submit(event: SubmitEvent) {
		event.preventDefault();
		search.now();
	}
</script>

<form class="w-72 max-w-full" role="search" onsubmit={submit}>
	<div class="flex items-center gap-2">
		<Input bind:value={search.query} type="search" aria-label="Search goods" placeholder="gr" />
		<span class="flex size-4.5 shrink-0 items-center">
			{#if search.loading}<Spinner />{/if}
		</span>
	</div>
	<Alert
		tone="error"
		class="mt-3"
		message={search.error instanceof Error ? search.error.message : null}
	/>
	<div class="mt-3 min-h-40 text-sm" aria-busy={search.loading}>
		{#if search.results}
			<p class="text-xs text-ink-muted" role="status">
				{search.results.length} for “{search.asked}”
			</p>
			<ul class="mt-1 text-ink">
				{#each search.results as name (name)}
					<li class="border-t border-line py-1">{name}</li>
				{/each}
			</ul>
		{:else if !search.error}
			<p class="text-xs text-ink-muted">Type to search. Enter asks at once.</p>
		{/if}
	</div>
</form>
