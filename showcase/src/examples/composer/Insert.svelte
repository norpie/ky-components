<script lang="ts">
	import { Chip } from 'ky-components';
	import { Composer } from 'ky-components/chat';

	let draft = $state('');
	let composer = $state<ReturnType<typeof Composer>>();

	const words = ['Good morning, all.', 'Rehearsal is at 19:00.', 'Bring your folders.'];
</script>

<div class="grid w-120 max-w-full gap-3">
	<div class="flex flex-wrap gap-2">
		{#each words as text (text)}
			<Chip onclick={() => composer?.insert(`${text} `)}>{text}</Chip>
		{/each}
	</div>
	<Composer
		bind:this={composer}
		bind:value={draft}
		onsend={() => (draft = '')}
		placeholder="Write to the choir"
	/>
</div>
