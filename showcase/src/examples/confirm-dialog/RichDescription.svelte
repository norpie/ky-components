<script lang="ts">
	import { Button, ConfirmDialog, Link } from 'ky-components';

	let open = $state(false);
</script>

<Button variant="danger" onclick={() => (open = true)}>Delete the category</Button>

<ConfirmDialog
	bind:open
	variant="danger"
	title="Delete the category?"
	confirmLabel="Delete"
	onconfirm={() => {}}
>
	{#snippet description()}
		<p>These lists lose it:</p>
		<ul class="mt-2 list-disc pl-5">
			<li>Weekly stock count</li>
			<li>Spare parts</li>
		</ul>
		<p class="mt-2">Their items stay. <Link href="#categories">How categories work</Link></p>
	{/snippet}
</ConfirmDialog>
