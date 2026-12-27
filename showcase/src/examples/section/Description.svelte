<script lang="ts">
	import { Button, Section } from 'ky-components';
</script>

<Section title="Access" description="Who can read these records, and who can change them.">
	{#snippet actions()}<Button size="sm">Invite</Button>{/snippet}
	<p class="text-sm text-ink-muted">Four people can read them and one can change them.</p>
</Section>
