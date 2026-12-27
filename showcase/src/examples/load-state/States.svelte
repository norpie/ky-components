<script lang="ts">
	import { Button, LoadState, Select, type LoadPhase } from 'ky-components';

	const items = [
		{ value: 'loading', label: 'Loading' },
		{ value: 'refreshing', label: 'Refreshing' },
		{ value: 'ready', label: 'Ready' },
		{ value: 'failed', label: 'Failed' },
		{ value: 'missing', label: 'Missing' },
		{ value: 'forbidden', label: 'Forbidden' },
		{ value: 'signed-out', label: 'Signed out' },
		{ value: 'limited', label: 'Limited' }
	];
	let choice = $state('failed');
	let tries = $state(0);

	let phase = $derived((choice === 'refreshing' ? 'loading' : choice) as LoadPhase);
</script>

<Select {items} bind:value={choice} label="State" class="w-48" />
<div class="mt-3 rounded-panel border border-line">
	<LoadState
		state={phase}
		refreshing={choice === 'refreshing'}
		onretry={() => tries++}
		class="px-4"
	>
		<p class="py-6 text-sm text-ink">The page's content.</p>
		{#snippet signIn()}<Button href="#sign-in">Sign in</Button>{/snippet}
	</LoadState>
</div>
<p class="mt-3 text-xs text-ink-muted">Try again pressed: {tries}</p>
