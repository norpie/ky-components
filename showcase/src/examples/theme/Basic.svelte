<script lang="ts">
	import { Button, theme, themes } from 'ky-components';
</script>

<div class="flex flex-wrap items-center gap-2">
	{#each themes as name (name)}
		<Button
			variant={theme.current === name ? 'primary' : 'secondary'}
			onclick={() => theme.set(name)}
		>
			{name}
		</Button>
	{/each}
</div>
<p class="mt-3 text-xs text-ink-muted">theme.current: {theme.current}</p>
