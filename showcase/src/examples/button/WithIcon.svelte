<script lang="ts">
	import { Button } from 'ky-components';
	import { ArrowRightIcon, DownloadSimpleIcon } from 'phosphor-svelte';
</script>

<div class="flex flex-wrap gap-3">
	<Button variant="primary" class="gap-2">
		<DownloadSimpleIcon size={16} />
		Export
	</Button>
	<Button class="gap-2">
		Continue
		<ArrowRightIcon size={16} />
	</Button>
</div>
