<script lang="ts">
	import { Table, Td, Th } from 'ky-components';
</script>

<Table label="Balances">
	<thead>
		<tr>
			<Th>Account</Th>
			<Th align="right">Balance</Th>
			<Th align="right">Change</Th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<Td class="text-ink">Operating</Td>
			<Td numeric>12,480.00</Td>
			<Td numeric class="text-green">+3.2%</Td>
		</tr>
		<tr>
			<Td class="text-ink">Reserve</Td>
			<Td numeric>3,051.50</Td>
			<Td numeric class="text-red">-0.8%</Td>
		</tr>
	</tbody>
</Table>
