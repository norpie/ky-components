<script lang="ts">
	import { SyncedLyrics, type LyricLine } from 'ky-components/media';

	const lines: LyricLine[] = [
		'The kettle hums before the light',
		'I count the boats along the quay',
		'',
		'We left the lantern burning low',
		'and all the gulls came home to stay',
		'',
		'So hum it slowly, hum it twice',
		'until the morning knows the tune'
	].map((text) => ({ text }));
</script>

<SyncedLyrics {lines} class="h-64 w-full max-w-md rounded-panel border border-line" />
