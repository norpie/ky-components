<script lang="ts">
	import { iconButtonClass } from 'ky-components';
	import { LinkIcon } from 'phosphor-svelte';
</script>

<div class="flex gap-2">
	<a href="https://example.com" aria-label="Link" class={iconButtonClass()}>
		<LinkIcon size={17} />
	</a>
	<a href="https://example.com" aria-label="Active link" class={iconButtonClass({ active: true })}>
		<LinkIcon size={17} />
	</a>
</div>
