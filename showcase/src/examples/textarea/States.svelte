<script lang="ts">
	import { Textarea } from 'ky-components';

	let value = $state('');
</script>

<div class="flex max-w-72 flex-col gap-3">
	<Textarea bind:value placeholder="Type here" aria-label="Bound textarea" />
	<p class="text-xs text-ink-muted">Characters: {value.length}</p>
	<Textarea value="Read only" readonly aria-label="Read only textarea" />
	<Textarea value="Disabled" disabled aria-label="Disabled textarea" />
	<Textarea value="Invalid" aria-invalid="true" aria-label="Invalid textarea" />
</div>
