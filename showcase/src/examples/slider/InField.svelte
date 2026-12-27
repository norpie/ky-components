<script lang="ts">
	import { Button, Field, Slider } from 'ky-components';

	let volume = $state(60);
	let rate = $state(1);
</script>

<form class="flex w-full max-w-72 flex-col gap-4">
	<Field label="Volume" hint="{volume} of 100">
		<Slider bind:value={volume} name="volume" valueText={(value) => `${value} percent`} />
	</Field>
	<Field label="Speed" hint="{rate}×">
		<Slider bind:value={rate} name="rate" min={0.5} max={2} step={0.1} tone="ink" />
	</Field>
	<Field label="Length" hint="Not known yet">
		<Slider max={Number.NaN} />
	</Field>
	<Button type="reset" size="sm" class="self-start">Reset</Button>
</form>
