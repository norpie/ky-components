<script lang="ts">
	import { Button, Textarea } from 'ky-components';
	import { AttachmentStrip, type AttachmentItem } from 'ky-components/chat';
	import { picture } from '../image-viewer/pictures.js';

	const all: AttachmentItem[] = [
		{ id: 1, name: 'first-loaves.svg', url: picture('sand', 320, 240) },
		{ id: 2, name: 'oven-times.pdf' }
	];

	let items = $state(all);
	let text = $state('Here is how the first batch came out.');
</script>

<div class="grid w-120 max-w-full gap-2">
	<Textarea aria-label="Edit message" bind:value={text} rows={2} />
	<AttachmentStrip
		{items}
		size="sm"
		onremove={(item) => (items = items.filter((other) => other.id !== item.id))}
	/>
	<div class="flex justify-end gap-2">
		<Button size="sm" onclick={() => (items = all)}>Cancel</Button>
		<Button size="sm" variant="primary">Save</Button>
	</div>
</div>
