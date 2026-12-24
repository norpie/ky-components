<script lang="ts">
	import { Field, Input, Radio, RadioGroup, Table, Td, Th } from 'ky-components';

	const id = $props.id();
	const daily = ['Monday', 'Tuesday'];
	const manual = ['Before the import', 'Before the cleanup'];

	let point = $state<string>();
</script>

<RadioGroup bind:value={point} label="Restore point" class="w-full gap-4">
	<Table tableLabel="Daily copies">
		<thead>
			<tr>
				<Th>Use</Th>
				<Th>Daily copy</Th>
			</tr>
		</thead>
		<tbody>
			{#each daily as day (day)}
				<tr>
					<Td class="w-0"><Radio id="{id}-{day}" value={day} /></Td>
					<Td class="text-ink"><label for="{id}-{day}">{day}</label></Td>
				</tr>
			{/each}
		</tbody>
	</Table>
	<Table tableLabel="Manual copies">
		<thead>
			<tr>
				<Th>Use</Th>
				<Th>Manual copy</Th>
			</tr>
		</thead>
		<tbody>
			{#each manual as name (name)}
				<tr>
					<Td class="w-0"><Radio value={name} aria-label={name} /></Td>
					<Td class="text-ink">{name}</Td>
				</tr>
			{/each}
		</tbody>
	</Table>
	<div class="flex flex-wrap items-end gap-3">
		<Radio value="time" label="At a time" class="pb-1.5" />
		<Field label="Time" hideLabel>
			<Input type="time" />
		</Field>
	</div>
</RadioGroup>
