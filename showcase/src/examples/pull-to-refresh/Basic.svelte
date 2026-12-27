<script lang="ts">
	import { IconButton } from 'ky-components';
	import { PullToRefresh } from 'ky-components/mobile';
	import ArrowClockwiseIcon from 'phosphor-svelte/lib/ArrowClockwiseIcon';

	const senders = ['The library', 'Allotment committee', 'Ana', 'The bike shop', 'Theo'];
	const subjects = ['Your loan is due', 'Water is off on Friday', 'Saturday?', 'Ready to collect'];

	const letter = (id: number) => ({
		id,
		from: senders[id % senders.length],
		subject: subjects[id % subjects.length]
	});
	let post = $state([7, 6, 5, 4, 3, 2, 1].map(letter));
	let refreshing = $state(false);
	let puller = $state<PullToRefresh>();

	async function check() {
		await new Promise((resolve) => setTimeout(resolve, 1200));
		post = [letter(post[0].id + 1), ...post];
	}
</script>

<div class="mx-auto w-full max-w-[32rem] p-4">
	<div class="flex flex-col rounded-panel border border-line">
		<div class="flex items-center justify-between border-b border-line py-1.5 pr-1.5 pl-4">
			<h3 class="text-base font-semibold">Post</h3>
			<IconButton
				icon={ArrowClockwiseIcon}
				label="Refresh"
				busy={refreshing}
				onclick={() => puller?.start()}
			/>
		</div>
		<div class="h-72 overflow-y-auto overscroll-contain">
			<PullToRefresh bind:this={puller} bind:refreshing refresh={check}>
				<ul class="divide-y divide-line">
					{#each post as item (item.id)}
						<li class="px-4 py-2.5">
							<span class="block font-medium">{item.from}</span>
							<span class="block text-sm text-ink-muted">{item.subject}</span>
						</li>
					{/each}
				</ul>
			</PullToRefresh>
		</div>
	</div>
</div>
