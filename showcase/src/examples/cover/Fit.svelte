<script lang="ts">
	import { Cover } from 'ky-components/media';

	const wide = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180" viewBox="0 0 320 180"><rect width="320" height="180" fill="#7a3b2e"/><circle cx="90" cy="90" r="54" fill="#f0d9b5"/><rect x="180" y="52" width="92" height="76" rx="8" fill="#2f6f62"/></svg>'
	)}`;
	const white = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300"><rect width="200" height="300" fill="#fbfaf7"/><circle cx="100" cy="124" r="56" fill="#e9e4da"/><path d="M40 232h120M62 252h76" stroke="#d8d2c6" stroke-width="7" stroke-linecap="round"/></svg>'
	)}`;
</script>

<div class="flex flex-wrap items-start gap-4">
	<figure class="w-32">
		<Cover title="Copper Hill" src={wide} />
		<figcaption class="mt-2 text-xs text-ink-muted">Cropped to the frame</figcaption>
	</figure>
	<figure class="w-32">
		<Cover title="Copper Hill" src={wide} fit="contain" />
		<figcaption class="mt-2 text-xs text-ink-muted">
			<code class="font-mono">fit="contain"</code>
		</figcaption>
	</figure>
	<figure class="w-32">
		<Cover title="Snowfield" src={white} />
		<figcaption class="mt-2 text-xs text-ink-muted">A nearly white one</figcaption>
	</figure>
	<figure class="w-32">
		<Cover title="A Picture That Is Gone" src="data:image/png;base64,AAAA" />
		<figcaption class="mt-2 text-xs text-ink-muted">Failed to load</figcaption>
	</figure>
</div>
