<script lang="ts">
	import { Button } from 'ky-components';
</script>

<div class="rounded-panel bg-on-overlay">
	<div
		class="flex flex-wrap items-center justify-between gap-3 rounded-panel bg-linear-100 from-overlay-strong via-series-3 to-on-overlay p-4 pt-24"
	>
		<Button variant="overlay">Rest</Button>
		<Button variant="overlay" data-show="hover">Hover</Button>
		<Button variant="overlay" data-show="pressed">Pressed</Button>
		<Button variant="overlay" data-show="focus">Focus</Button>
		<Button variant="overlay" disabled>Disabled</Button>
		<Button variant="overlay" busy>Busy</Button>
	</div>
</div>
