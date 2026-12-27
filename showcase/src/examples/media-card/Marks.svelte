<script lang="ts">
	import { MediaCard } from 'ky-components/media';

	const white = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300"><rect width="200" height="300" fill="#fbfaf7"/><circle cx="100" cy="124" r="56" fill="#ece7dd"/><path d="M40 232h120M62 252h76" stroke="#d8d2c6" stroke-width="7" stroke-linecap="round"/></svg>'
	)}`;
</script>

<div class="grid grid-cols-[repeat(auto-fill,minmax(calc(var(--spacing)*30),1fr))] gap-4">
	<MediaCard title="Night Ferry" sub="42 min left" src={white} progress={0.6} href="#marks" />
	<MediaCard title="Small Hours" sub="Watched" src={white} done href="#marks" />
	<MediaCard
		title="Lantern Street"
		sub="3 seasons"
		src={white}
		count={12}
		countLabel="unwatched"
		href="#marks"
	/>
	<MediaCard title="Paper Boats" sub="2023" src={white} badge="Missing" href="#marks" />
	<MediaCard title="Tidewater" sub="Playing" current progress={0.25} href="#marks" />
	<MediaCard title="Kitchen Radio" sub="2014" progress={0.8} done count={3} href="#marks" />
	<MediaCard
		title="The Cartographer"
		sub="2024"
		src={white}
		tag="4K"
		badge="Ready"
		badgeTone="good"
		href="#marks"
	/>
	<MediaCard
		title="Winter Ledger"
		sub="Season 2"
		src={white}
		badge="Downloading"
		badgeTone="warning"
		progress={0.35}
		href="#marks"
	/>
	<MediaCard
		title="Low Water"
		sub="2020"
		src={white}
		tag="New"
		badge="Failed"
		badgeTone="bad"
		count={2}
		countLabel="attempts"
		href="#marks"
	/>
	<MediaCard title="Ola Brenn" sub="Artist" shape="round" href="#marks" />
	<MediaCard title="Pell & Daughter" sub="Artist" shape="round" src={white} current href="#marks" />
	<MediaCard
		title="The Gull Quartet"
		sub="Artist"
		shape="round"
		src={white}
		tag="Live"
		count={3}
		progress={0.5}
		href="#marks"
	/>
	<MediaCard
		title="The Year the Orchard Would Not Stop Giving"
		titleLines={2}
		sub="Two lines of title"
		src={white}
		href="#marks"
	/>
</div>
