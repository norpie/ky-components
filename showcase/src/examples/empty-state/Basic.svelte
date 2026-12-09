<script lang="ts">
	import { Button, EmptyState } from 'ky-components';
</script>

<div class="grid gap-4">
	<div class="rounded-panel border border-line">
		<EmptyState>No records match.</EmptyState>
	</div>
	<div class="rounded-panel border border-line">
		<EmptyState>
			There are no suppliers yet.
			{#snippet action()}<Button href="#new">Add a supplier</Button>{/snippet}
		</EmptyState>
	</div>
</div>
