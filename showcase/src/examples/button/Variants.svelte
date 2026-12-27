<script lang="ts">
	import { Button } from 'ky-components';

	const variants = [
		'primary',
		'secondary',
		'ghost',
		'buy',
		'sell',
		'warning',
		'danger',
		'danger-solid'
	] as const;
</script>

<div class="flex flex-wrap gap-3">
	{#each variants as variant (variant)}
		<Button {variant}>{variant}</Button>
	{/each}
</div>
