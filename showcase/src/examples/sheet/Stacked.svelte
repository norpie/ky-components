<script lang="ts">
	import { Button, Sheet } from 'ky-components';

	let open = $state(false);
	let inner = $state(false);
</script>

<Button onclick={() => (open = true)}>Open the first sheet</Button>

<Sheet bind:open title="Steel bolts">
	<Button onclick={() => (inner = true)}>Open a second</Button>
	<Sheet bind:open={inner} title="Shelf B 4">
		<p class="text-sm text-ink-muted">Back, Escape and a drag close this one alone.</p>
	</Sheet>
</Sheet>
