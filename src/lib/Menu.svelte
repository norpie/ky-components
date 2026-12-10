<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		/** What opens the menu. Rendered inside the trigger button. */
		trigger: Snippet;
		children: Snippet;
		open?: boolean;
		/** The accessible name of the trigger, for a trigger that is an icon or an initial. */
		label?: string;
		/** Which edge of the trigger the menu lines up with. */
		align?: 'start' | 'center' | 'end';
		class?: string;
		contentClass?: string;
	}

	let {
		trigger,
		children,
		open = $bindable(),
		label,
		align = 'end',
		class: className,
		contentClass
	}: Props = $props();
</script>

<DropdownMenu.Root bind:open={() => open ?? false, (next) => (open = next)}>
	<DropdownMenu.Trigger
		aria-label={label}
		class={cn(
			'inline-flex h-9 min-w-0 items-center gap-2 rounded-control border border-line bg-surface-raised px-2 text-sm text-ink',
			'hover:border-line-strong',
			className
		)}
	>
		{@render trigger()}
	</DropdownMenu.Trigger>
	<DropdownMenu.Portal>
		<DropdownMenu.Content
			{align}
			sideOffset={5}
			class={cn(
				'z-70 max-h-(--bits-floating-available-height) max-w-(--bits-floating-available-width) min-w-48 overflow-y-auto rounded-panel border border-line-strong bg-surface-raised p-1 shadow-panel outline-none',
				contentClass
			)}
		>
			{@render children()}
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
