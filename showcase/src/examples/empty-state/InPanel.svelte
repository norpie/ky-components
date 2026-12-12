<script lang="ts">
	import { Button, EmptyState, Panel } from 'ky-components';
</script>

<Panel title="Suppliers" as="h3" flush>
	<EmptyState title="No suppliers yet" as="h4">
		Suppliers you add appear here, with their open orders.
		{#snippet action()}<Button href="#new">Add a supplier</Button>{/snippet}
	</EmptyState>
</Panel>
