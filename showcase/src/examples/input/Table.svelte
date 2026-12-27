<script lang="ts">
	import { Input } from 'ky-components';

	const columns = ['Rest', 'Hover', 'Focus', 'Invalid', 'Disabled', 'Read only'];
	const sizes = ['md', 'sm'] as const;
</script>

<div class="overflow-x-auto p-1">
	<div class="grid min-w-xl grid-cols-6 items-center gap-3 text-center">
		{#each columns as column (column)}
			<span class="text-sm text-ink-muted">{column}</span>
		{/each}
		{#each sizes as size (size)}
			<Input {size} value="12.50" aria-label="Rest {size}" />
			<Input {size} value="12.50" aria-label="Hover {size}" data-show="hover" />
			<Input {size} value="12.50" aria-label="Focus {size}" data-show="focus" />
			<Input {size} value="12.50" aria-label="Invalid {size}" aria-invalid="true" />
			<Input {size} value="12.50" aria-label="Disabled {size}" disabled />
			<Input {size} value="12.50" aria-label="Read only {size}" readonly />
		{/each}
	</div>
</div>
