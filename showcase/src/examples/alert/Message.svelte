<script lang="ts">
	import { Alert, Switch } from 'ky-components';

	let error = $state<string | null>(null);
</script>

<div class="flex flex-col items-start gap-3">
	<Switch
		bind:checked={
			() => error !== null, (on) => (error = on ? 'The list could not be saved.' : null)
		}
		label="The list fails to save"
	/>
	<Alert tone="error" message={error} class="w-full" />
</div>
