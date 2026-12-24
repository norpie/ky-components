<script lang="ts">
	import { Button, Section } from 'ky-components';
</script>

<div class="flex flex-col gap-6">
	<Section title="Recent changes">
		{#snippet actions()}<span class="text-2xs text-ink-muted">Last 7 days</span>{/snippet}
		<p class="text-sm text-ink-muted">Two records were changed today.</p>
	</Section>
	<Section title="Members">
		{#snippet actions()}<Button size="sm">Add a member</Button>{/snippet}
		<p class="text-sm text-ink-muted">Four people can read this list.</p>
	</Section>
</div>
