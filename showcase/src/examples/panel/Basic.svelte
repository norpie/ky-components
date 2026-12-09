<script lang="ts">
	import { Panel, StatusBadge, TextAction } from 'ky-components';
</script>

<Panel eyebrow="Account" title="Balance">
	{#snippet action()}
		<TextAction>Statement</TextAction>
	{/snippet}
	<p class="text-sm text-ink-muted">Panels own their padding and the gap under the header.</p>
	<StatusBadge tone="good" class="mt-3">Up to date</StatusBadge>
</Panel>
