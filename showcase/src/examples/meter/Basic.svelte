<script lang="ts">
	import { Meter } from 'ky-components';
</script>

<div class="flex max-w-72 flex-col gap-4">
	<div class="flex flex-col gap-1.5">
		<div class="flex items-baseline justify-between text-xs text-ink-muted">
			<span>Quota used</span>
			<span class="font-mono text-ink">25%</span>
		</div>
		<Meter value={25} label="Quota used" />
	</div>
	<div class="flex flex-col gap-1.5">
		<div class="flex items-baseline justify-between text-xs text-ink-muted">
			<span>Stock filled</span>
			<span class="font-mono text-ink">420 / 500</span>
		</div>
		<Meter value={420} max={500} label="Stock filled" />
	</div>
	<div class="flex max-w-40 flex-col gap-1.5">
		<div class="flex items-baseline justify-between text-xs text-ink-muted">
			<span>Complete</span>
			<span class="font-mono text-ink">100%</span>
		</div>
		<Meter value={100} label="Complete" />
	</div>
</div>
