<script lang="ts">
	import { Alert, Button } from 'ky-components';

	let failed = $state(false);
</script>

<div class="flex flex-col items-start gap-3">
	<Button onclick={() => (failed = !failed)}>{failed ? 'Clear the error' : 'Fail to load'}</Button>
	{#if failed}
		<Alert tone="error" class="w-full">The list could not be loaded.</Alert>
	{/if}
</div>
