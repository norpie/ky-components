<script lang="ts">
	import { Button, Sheet } from 'ky-components';

	let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Open sheet</Button>

<Sheet bind:open title="Steel bolts" description="Stock item, 1,240 on hand" class="px-0 py-1.5">
	{#each ['Adjust the count', 'Move to another shelf', 'Print a label'] as action (action)}
		<button
			class="flex min-h-touch-row w-full items-center px-5 text-left text-base hover:bg-surface-hover active:bg-surface-active"
			onclick={() => (open = false)}
		>
			{action}
		</button>
	{/each}
</Sheet>
