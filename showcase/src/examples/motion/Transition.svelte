<script lang="ts">
	import { Button, motion } from 'ky-components';
	import { fly } from 'svelte/transition';

	let shown = $state(true);
</script>

<div class="grid justify-items-center gap-3">
	<Button onclick={() => (shown = !shown)}>{shown ? 'Hide' : 'Show'}</Button>
	<div class="min-h-8">
		{#if shown}
			<p
				transition:fly={{ y: motion.distance(12), duration: motion.duration(180) }}
				class="text-sm"
			>
				Order placed.
			</p>
		{/if}
	</div>
</div>
