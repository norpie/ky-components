<script lang="ts">
	import { Radio, RadioGroup } from 'ky-components';

	const columns = ['Rest', 'Hover', 'Pressed', 'Focus', 'Disabled'];
	const rows = [
		{ label: 'Off', value: undefined },
		{ label: 'On', value: 'on' }
	];
</script>

<div class="overflow-x-auto p-1">
	<div class="flex min-w-md flex-col gap-3">
		<div class="grid grid-cols-5 justify-items-center text-sm text-ink-muted">
			{#each columns as column (column)}
				<span>{column}</span>
			{/each}
		</div>
		{#each rows as { label, value } (label)}
			<RadioGroup {value} label="{label}, each state" class="grid grid-cols-5 justify-items-center">
				<Radio value="on" {label} />
				<Radio value="on" {label} data-show="hover" />
				<Radio value="on" {label} data-show="pressed" />
				<Radio value="on" {label} data-show="focus" />
				<Radio value="on" {label} disabled />
			</RadioGroup>
		{/each}
	</div>
</div>
