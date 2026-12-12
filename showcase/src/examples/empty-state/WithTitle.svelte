<script lang="ts">
	import { Button, EmptyState } from 'ky-components';
</script>

<EmptyState title="No suppliers yet">
	Suppliers you add appear here, with their open orders.
	{#snippet action()}<Button href="#new">Add a supplier</Button>{/snippet}
</EmptyState>
