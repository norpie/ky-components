<script lang="ts">
	import { Button, Modal, Table, Td, Th } from 'ky-components';

	let open = $state(false);

	const lots = Array.from({ length: 20 }, (_, index) => ({
		lot: `Lot ${index + 1}`,
		tonnes: ((index * 37) % 90) + 3
	}));
</script>

<Button onclick={() => (open = true)}>Choose a lot</Button>

<Modal bind:open title="Lots in the north yard">
	<Table surface="raised" bleed label="Lots" class="h-64">
		<thead>
			<tr>
				<Th>Lot</Th>
				<Th align="right">Tonnes</Th>
			</tr>
		</thead>
		<tbody>
			{#each lots as lot (lot.lot)}
				<tr>
					<Td class="text-ink">{lot.lot}</Td>
					<Td numeric>{lot.tonnes}</Td>
				</tr>
			{/each}
		</tbody>
	</Table>
</Modal>
