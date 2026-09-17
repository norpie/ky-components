<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children: Snippet;
		onSelect?: () => void;
		disabled?: boolean;
		class?: string;
	}

	let { children, onSelect, disabled = false, class: className }: Props = $props();
</script>

<DropdownMenu.Item
	{disabled}
	onSelect={() => onSelect?.()}
	class={cn(
		'flex cursor-pointer items-center gap-2 rounded-soft px-2 py-1.75 text-sm text-ink-muted',
		'data-disabled:cursor-not-allowed data-disabled:text-ink-faint data-highlighted:bg-purple-soft data-highlighted:text-ink',
		className
	)}
>
	{@render children()}
</DropdownMenu.Item>
