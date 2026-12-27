<script lang="ts">
	import { VolumeControl } from 'ky-components/media';

	let value = $state(0.7);
	let muted = $state(false);
</script>

<div class="flex flex-col items-center gap-2">
	<VolumeControl bind:value bind:muted class="w-56" />
	<p class="text-sm text-ink-muted tabular-nums">
		{muted ? 'Muted' : `${Math.round(value * 100)} %`}
	</p>
</div>
