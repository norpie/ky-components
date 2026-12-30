<script lang="ts">
	import { Alert, Switch } from 'ky-components';

	let failed = $state(false);
</script>

<div class="flex flex-col items-start gap-3">
	<Switch bind:checked={failed} label="The list fails to load" />
	{#if failed}
		<Alert tone="error" class="w-full">The list could not be loaded.</Alert>
	{/if}
</div>
