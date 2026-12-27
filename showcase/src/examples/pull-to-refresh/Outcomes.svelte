<script lang="ts">
	import { IconButton, SegmentedControl, Toaster, toast } from 'ky-components';
	import { PullToRefresh } from 'ky-components/mobile';
	import ArrowClockwiseIcon from 'phosphor-svelte/lib/ArrowClockwiseIcon';

	const outcomes = [
		{ value: 'quick', label: 'Quick' },
		{ value: 'slow', label: '6 seconds' },
		{ value: 'failing', label: 'Failing' }
	];
	let outcome = $state('quick');
	let refreshing = $state(false);
	let puller = $state<PullToRefresh>();
	let checked = $state(0);

	async function check() {
		await new Promise((resolve) => setTimeout(resolve, outcome === 'slow' ? 6000 : 100));
		if (outcome === 'failing') {
			toast.error('The parcel service did not answer.', { title: 'Not refreshed' });
			throw new Error('no answer');
		}
		checked++;
	}
</script>

<Toaster />

<div class="mx-auto flex w-full max-w-[32rem] flex-col gap-3 p-4">
	<div class="flex items-center justify-between gap-3">
		<SegmentedControl items={outcomes} bind:value={outcome} label="How the refresh goes" />
		<IconButton
			icon={ArrowClockwiseIcon}
			label="Refresh"
			busy={refreshing}
			onclick={() => puller?.start()}
		/>
	</div>
	<div class="h-60 overflow-y-auto overscroll-contain rounded-panel border border-line">
		<PullToRefresh bind:this={puller} bind:refreshing refresh={check}>
			<p class="p-4 pt-20 text-center text-sm text-ink-muted">Checked {checked} times.</p>
		</PullToRefresh>
	</div>
</div>
