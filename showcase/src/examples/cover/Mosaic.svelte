<script lang="ts">
	import { Cover } from 'ky-components/media';

	const tile = (ground: string, mark: string) =>
		`data:image/svg+xml,${encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="${ground}"/><circle cx="50" cy="50" r="28" fill="${mark}"/><circle cx="50" cy="50" r="7" fill="${ground}"/></svg>`
		)}`;

	const tiles = [
		tile('#24505f', '#e8b86d'),
		tile('#6d3550', '#f1d9d0'),
		tile('#44602f', '#dfe8b0'),
		tile('#2f3566', '#9fc6f2')
	];
</script>

<div class="flex flex-wrap items-start gap-4">
	<Cover title="Slow Sunday" covers={tiles} shape="square" class="w-32" />
	<Cover title="Kitchen Radio" covers={tiles.slice(0, 2)} shape="square" class="w-32" />
	<Cover title="Empty Playlist" shape="square" covers={[]} class="w-32" />
</div>
