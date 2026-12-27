<script lang="ts">
	import { Cover, type CoverShape } from 'ky-components/media';

	// A drawn picture, so that the example needs no files.
	const picture = (width: number, height: number) =>
		`data:image/svg+xml,${encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="#1f4e63"/><circle cx="${width * 0.68}" cy="${height * 0.3}" r="${width * 0.16}" fill="#f2c36b"/><path d="M0 ${height * 0.78}L${width * 0.34} ${height * 0.46}L${width * 0.62} ${height * 0.72}L${width * 0.78} ${height * 0.6}L${width} ${height * 0.8}V${height}H0Z" fill="#0f2a37"/></svg>`
		)}`;

	const shapes: { shape: CoverShape; title: string; src: string; width: string }[] = [
		{ shape: 'portrait', title: 'Paper Boats', src: picture(200, 300), width: 'w-32' },
		{ shape: 'square', title: 'Small Hours', src: picture(300, 300), width: 'w-32' },
		{ shape: 'landscape', title: 'Night Ferry', src: picture(320, 180), width: 'w-56' },
		{ shape: 'round', title: 'Ola Brenn', src: picture(300, 300), width: 'w-32' }
	];
</script>

<div class="flex flex-wrap items-start gap-4">
	{#each shapes as { shape, title, src, width } (shape)}
		<div class={width}>
			<Cover {title} {src} {shape} />
			<p class="mt-2 text-xs text-ink-muted">{shape}</p>
		</div>
	{/each}
</div>
