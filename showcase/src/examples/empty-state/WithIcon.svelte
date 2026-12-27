<script lang="ts">
	import { Button, EmptyState } from 'ky-components';
	import PackageIcon from 'phosphor-svelte/lib/PackageIcon';
</script>

<EmptyState title="No lots in the north yard" icon={PackageIcon}>
	Lots appear here once they are weighed in.
	{#snippet action()}
		<Button variant="primary" href="#add">Add a lot</Button>
		<Button variant="ghost" href="#import">Import a list</Button>
	{/snippet}
</EmptyState>
