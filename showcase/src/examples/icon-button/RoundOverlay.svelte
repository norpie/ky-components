<script lang="ts">
	import { IconButton } from 'ky-components';
	import HeartIcon from 'phosphor-svelte/lib/HeartIcon';
	import PlayIcon from 'phosphor-svelte/lib/PlayIcon';

	let liked = $state(false);
	let loading = $state(false);

	function play() {
		loading = true;
		setTimeout(() => (loading = false), 2000);
	}
</script>

<div class="flex flex-col gap-3">
	<div class="flex gap-2">
		<IconButton
			label="Like"
			icon={HeartIcon}
			active={liked}
			aria-pressed={liked}
			round
			onclick={() => (liked = !liked)}
		/>
		<IconButton label="Play" icon={PlayIcon} round busy={loading} onclick={play} />
	</div>
	<div class="rounded-panel bg-on-overlay">
		<div
			class="flex flex-wrap items-center justify-between gap-3 rounded-panel bg-linear-100 from-overlay-strong via-series-3 to-on-overlay p-4 pt-24"
		>
			<IconButton label="Play" icon={PlayIcon} variant="overlay" round />
			<IconButton label="Play" icon={PlayIcon} variant="overlay" round data-show="hover" />
			<IconButton label="Play" icon={PlayIcon} variant="overlay" round data-show="pressed" />
			<IconButton label="Play" icon={PlayIcon} variant="overlay" round data-show="focus" />
			<IconButton label="Like" icon={HeartIcon} variant="overlay" active />
			<IconButton label="Play" icon={PlayIcon} variant="overlay" disabled />
			<IconButton label="Play" icon={PlayIcon} variant="overlay" busy />
		</div>
	</div>
</div>
