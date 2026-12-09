<script lang="ts">
	import { Meter } from 'ky-components';
</script>

<div class="flex max-w-72 flex-col gap-3">
	<Meter value={25} label="Quota used" />
	<Meter value={420} max={500} label="Stock filled" />
	<Meter value={100} label="Complete" class="max-w-40" />
</div>
