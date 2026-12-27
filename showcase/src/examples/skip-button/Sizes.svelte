<script lang="ts">
	import { SkipButton } from 'ky-components/media';

	let position = $state(120);
	const onskip = (seconds: number) => (position = Math.max(0, position + seconds));
</script>

<div class="flex flex-col items-center gap-3">
	<div class="flex flex-wrap items-center justify-center gap-4">
		<SkipButton seconds={-10} {onskip} size="sm" />
		<SkipButton seconds={-10} {onskip} size="md" />
		<SkipButton seconds={-10} {onskip} />
		<SkipButton seconds={30} {onskip} />
		<SkipButton seconds={120} {onskip} />
		<SkipButton seconds={30} {onskip} disabled />
	</div>
	<p class="text-sm text-ink-muted tabular-nums">At {position} seconds</p>
</div>
