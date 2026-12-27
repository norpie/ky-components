<script lang="ts">
	import { iconButtonClass } from 'ky-components';
	import LinkIcon from 'phosphor-svelte/lib/LinkIcon';
</script>

<div class="flex gap-2">
	<a href="https://example.com" aria-label="Link" class={iconButtonClass()}>
		<LinkIcon weight="light" size={17} aria-hidden="true" />
	</a>
	<a href="https://example.com" aria-label="Active link" class={iconButtonClass({ active: true })}>
		<LinkIcon weight="light" size={17} aria-hidden="true" />
	</a>
</div>
