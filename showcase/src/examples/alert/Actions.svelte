<script lang="ts">
	import { Alert, Button } from 'ky-components';
</script>

<div class="flex flex-col gap-3">
	<Alert tone="error" title="The records could not be loaded">
		The server did not answer.
		{#snippet actions()}<Button>Retry</Button>{/snippet}
	</Alert>
	<Alert tone="warning" title="This record was changed elsewhere">
		Name and Amount have new values. Saving sends only the fields you changed.
		{#snippet actions()}
			<Button>Show the new values</Button>
			<Button variant="ghost">Keep editing</Button>
		{/snippet}
	</Alert>
</div>
