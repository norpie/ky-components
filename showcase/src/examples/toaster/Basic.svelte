<script lang="ts">
	import { Button, Toaster, toast } from 'ky-components';
</script>

<div class="flex flex-wrap gap-2">
	<Button onclick={() => toast.success('Order placed')}>Order placed</Button>
	<Button onclick={() => toast.info('Nothing left to read')}>Nothing left to read</Button>
	<Button
		onclick={() =>
			toast.error(
				'Insufficient balance: the order needs $1,200.00 and the account holds $940.50.',
				{
					title: 'Order refused'
				}
			)}
	>
		Order refused
	</Button>
	<Button
		onclick={() =>
			toast.success('The funds reach your bank account once it is processed.', {
				title: 'Withdrawal requested'
			})}
	>
		Withdrawal requested
	</Button>
</div>

<Toaster />
