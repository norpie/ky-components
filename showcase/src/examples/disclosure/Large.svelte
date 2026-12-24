<script lang="ts">
	import { Disclosure } from 'ky-components';
</script>

<Disclosure summaryClass="text-lg font-medium text-ink">
	{#snippet summary()}
		Archived lists <span class="text-sm font-normal text-ink-muted">3</span>
	{/snippet}
	<ul class="text-sm text-ink">
		<li>Spring list</li>
		<li>Summer list</li>
		<li>Winter list</li>
	</ul>
</Disclosure>
