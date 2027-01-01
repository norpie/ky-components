<script lang="ts">
	import { IconButton } from 'ky-components';
	import ArrowDownIcon from 'phosphor-svelte/lib/ArrowDownIcon';
	import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import ArrowUpIcon from 'phosphor-svelte/lib/ArrowUpIcon';
</script>

<div class="flex gap-2">
	<IconButton label="Above" icon={ArrowUpIcon} tooltipSide="top" />
	<IconButton label="Right" icon={ArrowRightIcon} tooltipSide="right" />
	<IconButton label="Below" icon={ArrowDownIcon} tooltipSide="bottom" />
	<IconButton label="Left" icon={ArrowLeftIcon} tooltipSide="left" />
</div>
