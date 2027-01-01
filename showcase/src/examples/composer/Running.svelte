<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Switch } from 'ky-components';
	import { Composer } from 'ky-components/chat';

	let draft = $state('');
	let queue = $state(false);
	let running = $state(false);
	let queued = $state(0);
	let last = $state('Send an order to start a four second check of the flour stock.');
	let timer: ReturnType<typeof setTimeout> | undefined;

	function start() {
		running = true;
		timer = setTimeout(() => {
			if (queued > 0) {
				queued -= 1;
				start();
			} else {
				running = false;
				last = 'The stock check is done.';
			}
		}, 4000);
	}

	function send() {
		draft = '';
		if (running) {
			queued += 1;
		} else {
			last = 'Checking the flour stock…';
			start();
		}
	}

	function stop() {
		clearTimeout(timer);
		running = false;
		queued = 0;
		last = 'The stock check was stopped.';
	}

	onDestroy(() => clearTimeout(timer));
</script>

<div class="grid w-120 max-w-full gap-3">
	<Switch bind:checked={queue} label="Send while it runs" />
	<p class="text-sm text-ink-muted">{last}</p>
	<Composer
		bind:value={draft}
		onsend={send}
		{running}
		onstop={stop}
		sendWhileRunning={queue}
		placeholder="Add to tomorrow's order"
		hint={queued > 0 ? `${queued} queued` : undefined}
	/>
</div>
