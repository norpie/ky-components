<script lang="ts">
	import { EmptyState } from 'ky-components';
	import { SplitView } from 'ky-components/mobile';
	import EnvelopeOpenIcon from 'phosphor-svelte/lib/EnvelopeOpenIcon';

	const letters = [
		{
			id: 1,
			from: 'The library',
			subject: 'Your loan is due',
			text: 'Two books are due back on Friday. You can renew them once more at the desk or by post.'
		},
		{
			id: 2,
			from: 'Allotment committee',
			subject: 'Water is off on Friday',
			text: 'The pipe by the north gate is being replaced. Fill your butts the evening before.'
		},
		{
			id: 3,
			from: 'Ana',
			subject: 'Saturday?',
			text: 'We are walking to the mill and back, leaving at ten. Bring something for lunch.'
		},
		{
			id: 4,
			from: 'The bike shop',
			subject: 'Ready to collect',
			text: 'New brake pads are on and the chain is oiled. We are open until six.'
		}
	];

	let open = $state(false);
	// Kept when the letter closes, which is still on screen while it slides out.
	let letter = $state<(typeof letters)[number]>();
</script>

<div class="h-96 w-full overflow-hidden rounded-panel border border-line">
	<SplitView
		bind:open
		listLabel="Post"
		detailLabel="Letter"
		title={letter?.from}
		detailKey={letter?.id}
		listWidth="15rem"
	>
		{#snippet list()}
			<ul class="divide-y divide-line">
				{#each letters as item (item.id)}
					<li>
						<button
							type="button"
							aria-current={open && letter?.id === item.id ? 'true' : undefined}
							onclick={() => {
								letter = item;
								open = true;
							}}
							class="block w-full px-4 py-2.5 text-left -outline-offset-2 hover:bg-surface-hover active:bg-surface-active aria-[current=true]:bg-accent-soft"
						>
							<span class="block truncate font-medium">{item.from}</span>
							<span class="block truncate text-sm text-ink-muted">{item.subject}</span>
						</button>
					</li>
				{/each}
			</ul>
		{/snippet}
		{#snippet detail()}
			<article class="flex flex-col gap-2 p-4">
				<h3 class="text-base font-semibold">{letter?.subject}</h3>
				<p class="text-sm text-ink-muted">From {letter?.from}</p>
				<p class="max-w-prose">{letter?.text}</p>
			</article>
		{/snippet}
		{#snippet empty()}
			<div class="p-4">
				<EmptyState icon={EnvelopeOpenIcon}>Choose a letter to read it.</EmptyState>
			</div>
		{/snippet}
	</SplitView>
</div>
