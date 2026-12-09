<script lang="ts">
	import { Input } from 'ky-components';

	let value = $state('');
</script>

<div class="flex max-w-72 flex-col gap-3">
	<Input bind:value placeholder="Type here" aria-label="Bound input" />
	<p class="text-xs text-ink-muted">Value: {value || '(empty)'}</p>
	<Input value="Read only" readonly aria-label="Read only input" />
	<Input value="Disabled" disabled aria-label="Disabled input" />
	<Input value="Invalid" aria-invalid="true" aria-label="Invalid input" />
	<Input type="number" value="12" aria-label="Number input" class="font-mono" />
</div>
