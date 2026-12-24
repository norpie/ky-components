<script lang="ts">
	import { Radio, RadioGroup } from 'ky-components';

	let size = $state<string>();
</script>

<div class="flex flex-col gap-4">
	<RadioGroup bind:value={size} label="Size">
		<Radio value="small" label="Small" />
		<Radio value="medium" label="Medium" />
		<Radio value="large" label="Large, sold out" disabled />
	</RadioGroup>
	<p class="text-xs text-ink-muted">Chosen: {size ?? 'none'}</p>
	<RadioGroup value="on" label="Disabled group" disabled>
		<Radio value="on" label="Chosen and disabled" />
		<Radio value="off" label="Not chosen and disabled" />
	</RadioGroup>
	<RadioGroup label="Invalid group" aria-invalid="true">
		<Radio value="yes" label="Invalid by attribute" />
		<Radio value="no" aria-label="Without visible text" />
	</RadioGroup>
</div>
