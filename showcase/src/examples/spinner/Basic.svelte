<script lang="ts">
	import { Button, Spinner } from 'ky-components';
</script>

<div class="flex flex-wrap items-center gap-6">
	<Spinner />
	<Spinner class="text-2xl" />
	<Button variant="primary" disabled class="gap-2">
		<span aria-hidden="true" class="inline-flex"><Spinner /></span>
		Saving
	</Button>
</div>
