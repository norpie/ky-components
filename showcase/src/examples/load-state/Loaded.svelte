<script lang="ts">
	import { load, LoadState, SegmentedControl } from 'ky-components';

	const answers = [
		{ value: 'some', label: 'Two lots' },
		{ value: 'none', label: 'No lots' },
		{ value: 'fail', label: 'Fails' }
	];
	let answer = $state('some');

	function fetchLots(which: string, signal: AbortSignal) {
		return new Promise<{ id: number; lot: string; tonnes: number }[]>((resolve, reject) => {
			const timer = setTimeout(() => {
				if (which === 'fail') reject({ status: 500, message: 'The yard did not answer.' });
				else
					resolve(
						which === 'none'
							? []
							: [
									{ id: 1, lot: 'Granite tiles, north yard', tonnes: 41 },
									{ id: 2, lot: 'Pine beams', tonnes: 14 }
								]
					);
			}, 700);
			signal.addEventListener('abort', () => clearTimeout(timer));
		});
	}

	// The choice is an input of the read, so changing it reads again.
	const lots = load((signal) => fetchLots(answer, signal));
</script>

<SegmentedControl items={answers} bind:value={answer} label="The server's answer" />

<div class="mt-3 rounded-panel border border-line">
	<LoadState
		loaded={lots}
		isEmpty={(all) => all.length === 0}
		emptyTitle="No lots yet"
		emptyText="Lots you add appear here."
		as="h4"
		class="px-4"
	>
		{#snippet children(all)}
			<ul class="py-4 text-sm text-ink">
				{#each all as item (item.id)}
					<li class="flex justify-between gap-4 py-1">
						<span class="min-w-0 wrap-anywhere">{item.lot}</span>
						<span class="font-mono">{item.tonnes.toFixed(1)} t</span>
					</li>
				{/each}
			</ul>
		{/snippet}
	</LoadState>
</div>
