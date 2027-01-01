<script lang="ts">
	import { Button } from 'ky-components';
	import { Thinking } from 'ky-components/chat';

	let running = $state(true);

	$effect(() => {
		if (!running) return;
		const timer = setTimeout(() => (running = false), 3000);
		return () => clearTimeout(timer);
	});
</script>

<div class="flex w-full max-w-chat flex-col gap-2">
	<Thinking {running} label={running ? undefined : 'Thought for 3 s'}>
		The choir rehearses on Tuesdays, and the hall is let to the dancers that week. The church room
		is free from seven, and it has a piano.
	</Thinking>
	<Thinking />
	<Button class="self-start" size="sm" disabled={running} onclick={() => (running = true)}>
		Run again
	</Button>
</div>
