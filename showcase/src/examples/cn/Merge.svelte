<script lang="ts">
	import { cn } from 'ky-components';

	const dim = false;
	const examples = [
		cn('p-4', 'p-2'),
		cn('text-ink-muted', dim && 'opacity-60', 'text-purple'),
		cn('text-micro', 'text-ink-muted')
	];
</script>

<ul class="flex flex-col gap-1 font-mono text-xs text-ink">
	{#each examples as result (result)}
		<li>{result}</li>
	{/each}
</ul>
