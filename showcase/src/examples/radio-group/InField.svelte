<script lang="ts">
	import { Field, Radio, RadioGroup } from 'ky-components';

	let delivery = $state<string>();
</script>

<div class="flex max-w-72 flex-col gap-4">
	<Field label="Delivery" required error={delivery ? null : 'Choose how it is delivered.'}>
		<RadioGroup bind:value={delivery}>
			<Radio value="collect" label="Collect it" />
			<Radio value="send" label="Send it" />
		</RadioGroup>
	</Field>
</div>
