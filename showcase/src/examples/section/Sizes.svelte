<script lang="ts">
	import { Section } from 'ky-components';
</script>

<div class="flex flex-col gap-6">
	<Section title="Large, the default">
		<p class="text-sm text-ink-muted">A part of a page.</p>
	</Section>
	<Section title="Base" size="base" as="h3">
		<p class="text-sm text-ink-muted">A step smaller.</p>
	</Section>
	<Section title="Small" size="sm" as="h4">
		<p class="text-sm text-ink-muted">For a dense dashboard with many sections.</p>
	</Section>
</div>
