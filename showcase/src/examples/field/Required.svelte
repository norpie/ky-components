<script lang="ts">
	import { Field, Input } from 'ky-components';
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Field label="Name" required>
		<Input placeholder="Required" />
	</Field>
	<Field label="Quantity" hint="Units" error="Must be a whole number.">
		<Input value="1.5" />
	</Field>
	<Field label="Email" required error="Enter an email address.">
		<Input type="email" />
	</Field>
</div>
