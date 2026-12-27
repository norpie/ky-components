<script lang="ts">
	import { IconButton } from 'ky-components';
	import { longPress } from 'ky-components/mobile';
	import PushPinIcon from 'phosphor-svelte/lib/PushPinIcon';

	let pinned = $state(false);
</script>

<div class="flex w-80 max-w-full items-center gap-2 rounded-panel border border-line pr-1.5">
	<div
		class="min-w-0 flex-1 px-4 py-3"
		{@attach longPress({
			onhold: () => (pinned = !pinned),
			haptic: () => navigator.vibrate?.(15)
		})}
	>
		<span class="block font-medium">Shopping list</span>
		<span class="block text-sm text-ink-muted" aria-live="polite">
			{pinned ? 'Pinned to the top' : 'Not pinned'}
		</span>
	</div>
	<IconButton
		icon={PushPinIcon}
		label={pinned ? 'Unpin Shopping list' : 'Pin Shopping list'}
		active={pinned}
		aria-pressed={pinned}
		onclick={() => (pinned = !pinned)}
	/>
</div>
