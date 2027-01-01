<script lang="ts">
	import { TextAction } from 'ky-components';
	import { AttachmentStrip, type AttachmentItem } from 'ky-components/chat';
	import { picture } from '../image-viewer/pictures.js';

	const all: AttachmentItem[] = [
		{ id: 1, name: 'north-bed.svg', url: picture('noon', 320, 240) },
		{ id: 2, name: 'greenhouse.svg', url: picture('dusk', 240, 320), state: 'uploading' },
		{
			id: 3,
			name: 'shed-roof.svg',
			url: picture('night', 320, 240),
			state: 'failed',
			problem: 'The connection was lost.'
		},
		{ id: 4, name: 'seed-list.pdf' },
		{ id: 5, name: 'minutes-of-the-annual-garden-club-meeting.txt' }
	];
	const problem = 'A sixth picture was left out. A message takes five files.';

	let items = $state(all);
	let error = $state<string | null>(problem);
</script>

<div class="grid w-120 max-w-full gap-3">
	<AttachmentStrip
		{items}
		{error}
		ondismiss={() => (error = null)}
		onremove={(item) => (items = items.filter((other) => other.id !== item.id))}
	/>
	<TextAction
		class="justify-self-start"
		onclick={() => {
			items = all;
			error = problem;
		}}
	>
		Put them back
	</TextAction>
</div>
