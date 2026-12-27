<script lang="ts">
	import { Button, Sheet } from 'ky-components';

	let open = $state(false);
</script>

<Button onclick={() => (open = true)}>About this page</Button>

<Sheet bind:open label="About this page">
	<p class="text-sm">Counts are updated when an order is filled.</p>
</Sheet>
