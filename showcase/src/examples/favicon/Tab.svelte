<script lang="ts">
	import favicon from 'ky-components/ky/favicon.svg';

	const strips = ['scheme-light', 'scheme-dark'];
</script>

<div class="flex flex-col gap-4">
	{#each strips as scheme (scheme)}
		<div class="{scheme} flex items-end gap-6 rounded-panel bg-chrome px-3 pt-3 text-ink">
			<div class="flex items-center gap-2 rounded-t-control bg-surface-raised px-3 py-2">
				<img src={favicon} alt="" width="16" height="16" />
				<span class="text-sm">Exchange</span>
			</div>
			<img src={favicon} alt="" width="32" height="32" class="mb-2" />
		</div>
	{/each}
</div>
