<script lang="ts">
	import { Section } from 'ky-components';
</script>

<div class="flex flex-col gap-6">
	<Section title="Small, the default">
		<p class="text-sm text-ink-muted">For a console page with many sections.</p>
	</Section>
	<Section title="Base" size="base" as="h3">
		<p class="text-sm text-ink-muted">A step larger.</p>
	</Section>
	<Section title="Large" size="lg" as="h4">
		<p class="text-sm text-ink-muted">For a page that is read more than worked.</p>
	</Section>
</div>
