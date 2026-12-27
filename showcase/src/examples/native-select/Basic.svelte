<script lang="ts">
	import { NativeSelect } from 'ky-components';

	let wood = $state('');
	let city = $state('ghent');
</script>

<div class="flex w-full max-w-72 flex-col gap-3">
	<NativeSelect
		bind:value={wood}
		label="Wood"
		placeholder="Choose a wood"
		items={[
			{ value: 'pine', label: 'Pine' },
			{ value: 'spruce', label: 'Spruce' },
			{ value: 'teak', label: 'Teak (sold out)', disabled: true }
		]}
	/>
	<NativeSelect bind:value={city} label="Harbour">
		<optgroup label="Belgium">
			<option value="antwerp">Antwerp</option>
			<option value="ghent">Ghent</option>
		</optgroup>
		<optgroup label="Netherlands">
			<option value="rotterdam">Rotterdam</option>
		</optgroup>
	</NativeSelect>
	<p class="text-xs text-ink-muted">Chosen: {wood || 'no wood'}, {city}</p>
</div>
