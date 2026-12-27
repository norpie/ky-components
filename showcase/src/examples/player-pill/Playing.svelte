<script lang="ts">
	import { PlayerPill } from 'ky-components/media';

	const tracks = [
		'Morning on the Jetty',
		'The Long Way Past the Allotments and Back Again',
		'Kettle Weather'
	];
	const length = 30;

	let at = $state(0);
	let playing = $state(false);
	let seconds = $state(12);

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => {
			if (seconds < length) seconds++;
			else next();
		}, 1000);
		return () => clearInterval(timer);
	});

	function next() {
		at = (at + 1) % tracks.length;
		seconds = 0;
	}
</script>

<PlayerPill
	class="w-full max-w-80"
	title={tracks[at]}
	sub="The Harbour Quartet"
	{playing}
	progress={seconds / length}
	onplaypause={() => (playing = !playing)}
	onnext={next}
	onopen={() => {}}
/>
