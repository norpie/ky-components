<script lang="ts">
	import { Button, confirm, ConfirmHost, TextAction } from 'ky-components';

	let last = $state('nothing yet');

	async function remove() {
		const sure = await confirm({
			title: 'Delete "Picnic list"?',
			description: 'Its 12 items are deleted too.',
			confirmLabel: 'Delete list'
		});
		last = sure ? 'deleted' : 'kept';
	}

	async function share() {
		const sure = await confirm({
			title: 'Share the list?',
			confirmLabel: 'Share',
			variant: 'primary'
		});
		last = sure ? 'shared' : 'not shared';
	}

	async function both() {
		const answers = await Promise.all([
			confirm({ title: 'Remove the first item?', confirmLabel: 'Remove first' }),
			confirm({ title: 'Remove the second item?', confirmLabel: 'Remove second' })
		]);
		last = `${answers.filter(Boolean).length} of 2 removed`;
	}
</script>

<!-- Once, near the root of the app. -->
<ConfirmHost />

<div class="flex flex-wrap items-center gap-3">
	<Button variant="danger" onclick={remove}>Delete list</Button>
	<Button onclick={share}>Share</Button>
	<TextAction onclick={both}>Ask two questions</TextAction>
</div>
<p role="status" class="mt-3 text-xs text-ink-muted">Last answer: {last}.</p>
