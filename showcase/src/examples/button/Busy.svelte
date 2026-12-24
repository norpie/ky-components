<script lang="ts">
	import { Button } from 'ky-components';

	let saving = $state(false);
	let checking = $state(false);

	function save() {
		saving = true;
		setTimeout(() => (saving = false), 2000);
	}

	function check() {
		checking = true;
		setTimeout(() => (checking = false), 2000);
	}
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button variant="primary" busy={saving} busyText="Saving…" onclick={save}>Save</Button>
	<Button busy={checking} busyText="Checking…" onclick={check}>Check</Button>
	<Button size="sm" busy>Refresh</Button>
	<Button variant="danger" busy>Delete</Button>
</div>
