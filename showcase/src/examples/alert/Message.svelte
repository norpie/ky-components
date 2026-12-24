<script lang="ts">
	import { Alert, Button } from 'ky-components';

	let error = $state<string | null>(null);
</script>

<div class="flex flex-col items-start gap-3">
	<Button onclick={() => (error = error ? null : 'The list could not be saved.')}>
		{error ? 'Clear the error' : 'Fail to save'}
	</Button>
	<Alert tone="error" message={error} class="w-full" />
</div>
