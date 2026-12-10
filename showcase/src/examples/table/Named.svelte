<script lang="ts">
	import { Table, Td, Th } from 'ky-components';
</script>

<Table tableLabel="Account balances">
	<thead>
		<tr>
			<Th>Account</Th>
			<Th align="right">Balance</Th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<Td class="text-ink">Operating</Td>
			<Td numeric>12,480.00</Td>
		</tr>
		<tr>
			<Td class="text-ink">Reserve</Td>
			<Td numeric>3,051.50</Td>
		</tr>
	</tbody>
</Table>
