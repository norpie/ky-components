<script lang="ts">
	import { Button, Spinner } from 'ky-components';
</script>

<div class="flex flex-wrap items-center gap-6">
	<Spinner label="Loading" />
	<Spinner label="Loading" class="text-2xl" />
	<Button variant="primary" disabled class="gap-2">
		<Spinner label="Saving" />
		Saving
	</Button>
</div>
