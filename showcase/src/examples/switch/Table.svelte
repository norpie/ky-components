<script lang="ts">
	import { Switch } from 'ky-components';

	const columns = ['Rest', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Busy'];
	const rows = [false, true];
</script>

<div class="overflow-x-auto p-1">
	<div class="grid min-w-lg grid-cols-6 items-center justify-items-center gap-y-3">
		{#each columns as column (column)}
			<span class="text-sm text-ink-muted">{column}</span>
		{/each}
		{#each rows as checked (checked)}
			{@const label = checked ? 'On' : 'Off'}
			<Switch {checked} {label} />
			<Switch {checked} {label} data-show="hover" />
			<Switch {checked} {label} data-show="pressed" />
			<Switch {checked} {label} data-show="focus" />
			<Switch {checked} {label} disabled />
			<Switch {checked} {label} busy />
		{/each}
	</div>
</div>
