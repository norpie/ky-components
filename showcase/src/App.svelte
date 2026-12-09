<script lang="ts">
	import { Button, TooltipProvider } from 'ky-components';

	const variants = ['primary', 'secondary', 'ghost', 'buy', 'sell'] as const;
</script>

<TooltipProvider>
	<main class="flex flex-wrap gap-3 p-6">
		{#each variants as variant (variant)}
			<Button {variant}>{variant}</Button>
		{/each}
	</main>
</TooltipProvider>
