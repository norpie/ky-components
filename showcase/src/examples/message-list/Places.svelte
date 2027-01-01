<script lang="ts">
	import { Button, cn } from 'ky-components';
	import { Message, MessageList, type ChatPosition } from 'ky-components/chat';
	import { picture } from '../image-viewer/pictures';

	const parts = ['sopranos', 'altos', 'tenors', 'basses'];
	const rows = Array.from({ length: 40 }, (_, i) => ({
		id: `choir-${i + 1}`,
		own: i % 4 === 0,
		text: `${i + 1}. The ${parts[i % 4]} meet at a quarter to seven on Tuesday.${
			i % 3 === 0 ? ' Bring the green folder, and a pencil for the breathing marks.' : ''
		}`
	}));

	let list = $state<MessageList>();
	let kept = $state<ChatPosition>();
	let tall = $state(true);
	let photo = $state<string>();
	let waiting = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => () => clearTimeout(timer));

	function loadPhoto() {
		photo = undefined;
		waiting = true;
		clearTimeout(timer);
		timer = setTimeout(() => {
			photo = picture('dusk', 800, 500);
			waiting = false;
		}, 2000);
	}
</script>

<div class="flex w-full max-w-chat flex-col gap-3">
	<div class="flex flex-wrap gap-2">
		<Button size="sm" onclick={() => list?.toMessage('choir-12')}>Go to message 12</Button>
		<Button size="sm" onclick={() => list?.toMessage('choir-30', { align: 'start' })}>
			Message 30 at the top
		</Button>
		<Button size="sm" onclick={() => (kept = list?.position())}>Keep the position</Button>
		<Button size="sm" disabled={!kept} onclick={() => kept && list?.restore(kept)}>
			Restore it
		</Button>
		<Button size="sm" onclick={() => (tall = !tall)}>Change the height</Button>
		<Button size="sm" disabled={waiting} onclick={loadPhoto}>
			Add a picture to message 5 in 2 s
		</Button>
	</div>
	<MessageList
		bind:this={list}
		class={cn('rounded-panel border border-line', tall ? 'h-[30rem]' : 'h-[18rem]')}
		label="Choir chat"
	>
		{#each rows as row (row.id)}
			<Message
				id={row.id}
				own={row.own}
				name={row.own ? 'You' : 'Henrik'}
				media={row.id === 'choir-5' && photo ? media : undefined}
			>
				{row.text}
			</Message>
		{/each}
	</MessageList>
</div>

<!-- Without a size of its own, so that it moves what is under it when it arrives. -->
{#snippet media()}
	<img src={photo} alt="The hall in the evening" class="max-w-full rounded-panel" />
{/snippet}
