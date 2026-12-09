<script lang="ts">
	import { Checkbox, Field } from 'ky-components';

	let accepted = $state(false);
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Field label="Terms" required error={accepted ? null : 'You must accept to continue.'}>
		<Checkbox bind:checked={accepted} label="I accept the terms" />
	</Field>
</div>
