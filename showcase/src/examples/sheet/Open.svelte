<script lang="ts">
	import { Button, Sheet } from 'ky-components';

	let open = $state(true);
</script>

<Button onclick={() => (open = true)}>Open sheet</Button>

<Sheet bind:open trapFocus={false} title="Steel bolts" description="Stock item, 1,240 on hand">
	<p class="text-sm">Drag it down by the handle, or press beside it.</p>
</Sheet>
