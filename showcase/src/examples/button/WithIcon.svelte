<script lang="ts">
	import { Button } from 'ky-components';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import DownloadSimpleIcon from 'phosphor-svelte/lib/DownloadSimpleIcon';
</script>

<div class="flex flex-wrap gap-3">
	<Button variant="primary" class="gap-2">
		<DownloadSimpleIcon weight="light" size={16} aria-hidden="true" />
		Export
	</Button>
	<Button class="gap-2">
		Continue
		<ArrowRightIcon weight="light" size={16} aria-hidden="true" />
	</Button>
</div>
