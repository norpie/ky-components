<script lang="ts">
	import { IconButton } from 'ky-components';
	import { QueueRow } from 'ky-components/media';
	import XIcon from 'phosphor-svelte/lib/XIcon';

	const art = (hue: number) =>
		`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="hsl(${hue} 45% 45%)"/><circle cx="40" cy="48" r="22" fill="hsl(${hue + 40} 70% 75%)"/></svg>`)}`;

	let tracks = $state([
		{ id: 1, title: 'Low Tide at Noon', sub: 'Ola Brenn', src: art(200), duration: 214 },
		{ id: 2, title: 'Lantern on the Marsh', sub: 'Ola Brenn', src: art(30), duration: 187 },
		{
			id: 3,
			title: 'The Year the Orchard Would Not Stop Giving',
			sub: 'Pell & Daughter',
			duration: 402
		},
		{ id: 4, title: 'Sixteen Gulls', sub: 'Ola Brenn', src: art(140), duration: 158 }
	]);
	let current = $state(2);
	let playing = $state(false);

	function play(id: number) {
		playing = current === id ? !playing : true;
		current = id;
	}
</script>

<ul class="w-full max-w-md" aria-label="Queue">
	{#each tracks as track (track.id)}
		<li>
			<QueueRow
				title={track.title}
				sub={track.sub}
				src={track.src}
				duration={track.duration}
				current={track.id === current}
				{playing}
				onplay={() => play(track.id)}
			>
				{#snippet actions()}
					<IconButton
						label="Remove {track.title}"
						icon={XIcon}
						size="md"
						round
						onclick={() => (tracks = tracks.filter((t) => t.id !== track.id))}
					/>
				{/snippet}
			</QueueRow>
		</li>
	{/each}
</ul>
