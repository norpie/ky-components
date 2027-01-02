<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import { cn } from './cn.js';

	let { class: className }: { class?: string } = $props();
</script>

<DropdownMenu.Separator
	class={cn('-mx-1 my-1 h-px bg-line in-data-sheet:-mx-2 in-data-sheet:my-2', className)}
/>
