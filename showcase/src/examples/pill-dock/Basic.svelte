<script lang="ts">
	import { Switch } from 'ky-components';
	import { PillDock } from 'ky-components/media';

	let hidden = $state(false);
	const pill = 'rounded-[--spacing(4)] border border-line bg-chrome px-5 py-3 text-sm shadow-panel';
</script>

<!-- The box keeps the dock inside the preview; in an app it is at the bottom of the window. -->
<div class="flex h-56 flex-col items-start rounded-panel border border-line p-4 [contain:layout]">
	<Switch bind:checked={hidden} label="Hidden" />
	<PillDock {hidden}>
		<span class={pill}>The player</span>
		<span class={pill}>The place</span>
	</PillDock>
</div>
