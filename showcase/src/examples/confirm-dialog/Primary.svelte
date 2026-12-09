<script lang="ts">
	import { Button, ConfirmDialog } from 'ky-components';

	let open = $state(false);
	let sent = $state(0);
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button onclick={() => (open = true)}>Send the report</Button>
	<span role="status" class="text-sm text-ink-muted">{sent > 0 ? `Sent ${sent}` : ''}</span>
</div>

<ConfirmDialog
	bind:open
	title="Send the report now?"
	description="It goes to all 12 members."
	confirmLabel="Send"
	onconfirm={() => (sent += 1)}
/>
