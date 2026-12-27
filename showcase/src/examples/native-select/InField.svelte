<script lang="ts">
	import { Button, Field, NativeSelect } from 'ky-components';

	let wood = $state('');
</script>

<form class="flex w-full max-w-72 flex-col items-start gap-4" onsubmit={(e) => e.preventDefault()}>
	<Field label="Wood" required error={wood ? null : 'Choose a wood.'} class="w-full">
		<NativeSelect
			bind:value={wood}
			name="wood"
			placeholder="Choose a wood"
			items={[
				{ value: 'pine', label: 'Pine' },
				{ value: 'spruce', label: 'Spruce' }
			]}
		/>
	</Field>
	<div class="flex gap-2">
		<Button type="submit" variant="primary" size="sm">Order</Button>
		<Button type="reset" size="sm">Reset</Button>
	</div>
</form>
