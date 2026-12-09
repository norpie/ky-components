<script lang="ts">
	import { Checkbox } from 'ky-components';

	let checked = $state(false);
</script>

<div class="flex flex-col gap-3">
	<Checkbox bind:checked label="Send me a receipt" />
	<p class="text-xs text-ink-muted">Checked: {checked}</p>
	<Checkbox checked label="Checked and disabled" disabled />
	<Checkbox label="Unchecked and disabled" disabled />
	<Checkbox label="Invalid by attribute" aria-invalid="true" />
	<Checkbox aria-label="Without visible text" />
</div>
