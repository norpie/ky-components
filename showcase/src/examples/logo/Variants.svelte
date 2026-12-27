<script lang="ts">
	import { Logo } from 'ky-components/ky';

	const variants = ['mark', 'icon', 'wordmark'] as const;
</script>

<div class="flex flex-wrap items-end justify-center gap-10">
	{#each variants as variant (variant)}
		<figure class="flex flex-col items-center gap-3">
			<Logo {variant} class="h-12" />
			<figcaption class="font-mono text-xs text-ink-muted">{variant}</figcaption>
		</figure>
	{/each}
</div>
