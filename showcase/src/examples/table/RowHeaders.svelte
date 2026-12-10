<script lang="ts">
	import { Table, Td, Th } from 'ky-components';
</script>

<Table tableLabel="Balances by account">
	<thead>
		<tr>
			<Th>Account</Th>
			<Th align="right">Balance</Th>
			<Th align="right">Change</Th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<Th scope="row">Operating</Th>
			<Td numeric>12,480.00</Td>
			<Td numeric class="text-green">+3.2%</Td>
		</tr>
		<tr>
			<Th scope="row">Reserve</Th>
			<Td numeric>3,051.50</Td>
			<Td numeric class="text-red">-0.8%</Td>
		</tr>
	</tbody>
</Table>
