<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import { cn } from './cn.js';
	import { menuRow } from './MenuContent.svelte';

	interface Props {
		value: string;
		children: Snippet;
		disabled?: boolean;
		class?: string;
	}

	// Renamed on the way in: the snippet below is also called `children`, and inside it the
	// prop would be the one shadowed.
	let { value, children: label, disabled = false, class: className }: Props = $props();
</script>

<DropdownMenu.RadioItem
	{value}
	{disabled}
	class={cn(
		menuRow,
		'not-data-disabled:data-[state=checked]:text-accent-ink not-data-disabled:data-highlighted:data-[state=checked]:text-accent-ink',
		className
	)}
>
	{#snippet children({ checked })}
		<span class="min-w-0">{@render label()}</span>
		<!-- The space is held while unchecked, so that choosing doesn't change the menu's width. -->
		<span class={cn('ml-auto flex shrink-0 pl-2', !checked && 'invisible')}>
			<CheckIcon size="1.15em" weight="light" />
		</span>
	{/snippet}
</DropdownMenu.RadioItem>
