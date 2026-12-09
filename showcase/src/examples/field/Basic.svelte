<script lang="ts">
	import { Field, Input } from 'ky-components';

	let price = $state('');
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Field label="Limit price" hint="Per unit">
		<Input bind:value={price} placeholder="0.00" inputmode="decimal" />
	</Field>
	<Field label="Note">
		<Input placeholder="Optional" />
	</Field>
</div>
