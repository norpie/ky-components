<script lang="ts">
	import { Button } from 'ky-components';
	import { KySpinner, Logo } from 'ky-components/ky';

	// The padding holds the arms, which reach a third of the size past the box.
	const sizes = [
		{ px: 16, height: 'h-[16px]', row: 'py-3' },
		{ px: 24, height: 'h-[24px]', row: 'py-3' },
		{ px: 48, height: 'h-[48px]', row: 'py-5' },
		{ px: 96, height: 'h-[96px]', row: 'py-9' }
	];

	let loading = $state(false);
</script>

<div class="mx-auto flex max-w-md flex-col items-center gap-4">
	<Button class="min-w-24" onclick={() => (loading = !loading)}>
		{loading ? 'Stop' : 'Start'}
	</Button>
	<div class="grid w-full grid-cols-[1fr_auto_1fr] items-center justify-items-center">
		<span class="pb-2 font-mono text-xs text-ink-muted">Logo</span>
		<span class="w-12"></span>
		<span class="pb-2 font-mono text-xs text-ink-muted">KySpinner</span>
		{#each sizes as { px, height, row } (px)}
			<div class={['flex justify-center justify-self-stretch border-t border-line', row]}>
				<Logo class={height} />
			</div>
			<span
				class="flex items-center justify-center self-stretch justify-self-stretch border-t border-line font-mono text-xs text-ink-muted"
			>
				{px} px
			</span>
			<div class={['flex justify-center justify-self-stretch border-t border-line', row]}>
				<KySpinner {loading} class={height} />
			</div>
		{/each}
	</div>
</div>
