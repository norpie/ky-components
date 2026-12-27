<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import { cn } from './cn.js';

	let { class: className }: { class?: string } = $props();
</script>

<DropdownMenu.Separator class={cn('my-1 h-px bg-line', className)} />
