<script lang="ts">
	import { Slider } from 'ky-components';

	const columns = ['Rest', 'Hover', 'Pressed', 'Focus', 'Disabled'];
	const tones = ['accent', 'ink'] as const;
</script>

<div class="overflow-x-auto p-1">
	<div class="grid min-w-lg grid-cols-5 items-center gap-x-4 gap-y-2 text-center">
		{#each columns as column (column)}
			<span class="text-sm text-ink-muted">{column}</span>
		{/each}
		{#each tones as tone (tone)}
			<Slider {tone} value={40} label="Rest {tone}" />
			<Slider {tone} value={40} label="Hover {tone}" data-show="hover" />
			<Slider {tone} value={40} label="Pressed {tone}" data-show="pressed" />
			<Slider {tone} value={40} label="Focus {tone}" data-show="focus" />
			<Slider {tone} value={40} label="Disabled {tone}" disabled />
		{/each}
	</div>
</div>
