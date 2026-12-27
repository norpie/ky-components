<script lang="ts">
	import { Alert } from 'ky-components';
</script>

<div class="flex flex-col gap-3">
	<Alert>You can read this record but not change it.</Alert>
	<Alert tone="success" title="Saved">Your changes are in place.</Alert>
	<Alert tone="warning" title="Connection lost">
		What you see may be out of date. Trying to reconnect.
	</Alert>
	<Alert tone="error" title="The records could not be loaded">The server did not answer.</Alert>
</div>
