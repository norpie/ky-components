<script lang="ts">
	import { Button, Sheet } from 'ky-components';

	let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Show movements</Button>

<Sheet bind:open title="Movements">
	<ul class="divide-y divide-line">
		{#each { length: 30 }, i (i)}
			<li class="flex min-h-touch-row items-center justify-between">
				<span>Order {1200 - i}</span>
				<span class="font-mono text-sm text-ink-muted tabular-nums">-{(i % 7) + 1}</span>
			</li>
		{/each}
	</ul>
</Sheet>
