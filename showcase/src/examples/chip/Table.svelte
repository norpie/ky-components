<script lang="ts">
	import { Chip } from 'ky-components';

	const columns = ['Rest', 'Hover', 'Pressed', 'Focus', 'Disabled'];
	const rows = [false, true];
</script>

<div class="overflow-x-auto p-1">
	<div class="grid min-w-md grid-cols-5 items-center justify-items-center gap-y-3">
		{#each columns as column (column)}
			<span class="text-sm text-ink-muted">{column}</span>
		{/each}
		{#each rows as pressed (pressed)}
			{@const label = pressed ? 'On' : 'Off'}
			<Chip {pressed}>{label}</Chip>
			<Chip {pressed} data-show="hover">{label}</Chip>
			<Chip {pressed} data-show="pressed">{label}</Chip>
			<Chip {pressed} data-show="focus">{label}</Chip>
			<Chip {pressed} disabled>{label}</Chip>
		{/each}
	</div>
</div>
