<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children: Snippet;
		value?: string;
		/** Names the group for a reader, and titles it on screen. */
		label?: string;
		class?: string;
	}

	let { children, value = $bindable(), label, class: className }: Props = $props();
</script>

<DropdownMenu.RadioGroup
	bind:value={() => value ?? '', (next) => (value = next)}
	class={cn('grid gap-0.5 in-data-sheet:gap-0', className)}
>
	{#if label}
		<DropdownMenu.GroupHeading
			class="px-3 pt-1 pb-0.5 text-2xs tracking-wide text-ink-muted uppercase in-data-sheet:pt-2"
		>
			{label}
		</DropdownMenu.GroupHeading>
	{/if}
	{@render children()}
</DropdownMenu.RadioGroup>
