<script lang="ts">
	import { JumpBar, type JumpMark } from 'ky-components/media';

	const marks: JumpMark[] = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((label, index) => ({
		label,
		index
	}));

	const years = Array.from({ length: 76 }, (_, i) => 1950 + i);
	let capacity = $state(12);
	// Single years where they fit, or else fives or decades.
	const span = $derived([1, 5, 10].find((size) => years.length / size <= capacity) ?? 25);
	const groups: JumpMark[] = $derived(
		years
			.filter((year) => year % span === 0 || year === years[0])
			.map((year) => ({
				label: span === 10 ? `${`${year}`.slice(2)}s` : `${year}`.slice(2),
				title: span === 1 ? `${year}` : `From ${year}`,
				index: year - years[0]
			}))
	);

	let letter = $state(0);
	let year = $state(40);
</script>

<div class="flex justify-center gap-12">
	<div class="h-40">
		<JumpBar {marks} activeIndex={letter} onjump={(mark) => (letter = mark.index)} label="Letter" />
	</div>
	<div class="h-60">
		<JumpBar
			marks={groups}
			activeIndex={year}
			onjump={(mark) => (year = mark.index)}
			oncapacity={(count) => (capacity = count)}
			label="Year"
		/>
	</div>
</div>
