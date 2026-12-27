<script lang="ts">
	import { Button, Input, Menu, MenuItem, Select } from 'ky-components';
	import { SeekBar, TvScreen, VolumeControl } from 'ky-components/media';

	let position = $state(95);
	let volume = $state(0.6);
	let name = $state('Kitchen radio');
	let quality = $state('auto');
	let said = $state('Nothing yet');
</script>

<TvScreen onback={() => (said = 'Back')}>
	<div class="mx-auto flex max-w-[calc(var(--spacing)*130)] flex-col gap-4">
		<h1 class="text-3xl font-semibold">Playback</h1>
		<p class="text-base text-ink-muted">
			A field or a slider keeps Left and Right. Up and Down move on from it.
		</p>
		<SeekBar {position} duration={600} label="Time" onseek={(seconds) => (position = seconds)} />
		<VolumeControl bind:value={volume} />
		<Input aria-label="Name of this device" bind:value={name} />
		<Select
			label="Quality"
			bind:value={quality}
			items={[
				{ value: 'auto', label: 'Automatic' },
				{ value: 'high', label: 'High' },
				{ value: 'low', label: 'Low' }
			]}
		/>
		<div class="flex items-center gap-3">
			<Menu>
				{#snippet trigger()}Sleep after{/snippet}
				{#each [15, 30, 60] as minutes (minutes)}
					<MenuItem onSelect={() => (said = `Sleeps after ${minutes} minutes`)}>
						{minutes} minutes
					</MenuItem>
				{/each}
			</Menu>
			<Button variant="ghost" onclick={() => (said = 'Restarted')}>Start again</Button>
		</div>
		<p role="status" class="text-sm text-ink-muted">{said}</p>
	</div>
</TvScreen>
