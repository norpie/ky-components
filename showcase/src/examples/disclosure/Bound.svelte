<script lang="ts">
	import { Button, Disclosure } from 'ky-components';

	let open = $state(false);
</script>

<div class="flex flex-col items-start gap-3">
	<Button onclick={() => (open = !open)}>{open ? 'Close the details' : 'Open the details'}</Button>
	<Disclosure summary="Details" bind:open>
		<p class="text-sm text-ink-muted">
			The button and the summary open and close the same content.
		</p>
	</Disclosure>
</div>
