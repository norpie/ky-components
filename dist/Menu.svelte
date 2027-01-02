<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import MenuContent from './MenuContent.svelte';

	interface Props {
		/** What opens the menu. Rendered inside the trigger button. */
		trigger: Snippet;
		children: Snippet;
		open?: boolean;
		/** The accessible name of the trigger, for a trigger that is an icon or an initial. */
		label?: string;
		/** Which edge of the trigger the menu lines up with. */
		align?: 'start' | 'center' | 'end';
		/** The trigger's look. `ghost` has no border or fill until it is under the pointer or open. */
		variant?: 'secondary' | 'ghost';
		/** As wide as it is high, for a trigger that is only an icon. */
		square?: boolean;
		/** A caret after the trigger's content. By default a `secondary` trigger that isn't `square` has one. */
		caret?: boolean;
		/** Names the thing the menu is for, at the top of the sheet. */
		title?: string;
		/** A muted line under the title. */
		description?: string;
		/** On a phone and a touch screen the menu is a sheet at the bottom of the window. */
		sheet?: boolean;
		/** Whether Back closes the sheet. */
		history?: boolean;
		/** Of the sheet's close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
		/**
		 * Of the trigger: `open` still opens the menu. An item that disables its own menu drops the
		 * focus, which would have returned to the trigger.
		 */
		disabled?: boolean;
		class?: string;
		contentClass?: string;
	}

	let {
		trigger,
		children,
		open = $bindable(),
		label,
		align = 'end',
		variant = 'secondary',
		square = false,
		caret,
		title,
		description,
		sheet = true,
		history = true,
		closeLabel,
		disabled = false,
		class: className,
		contentClass
	}: Props = $props();

	const isOpen = $derived(open ?? false);
	let button = $state<HTMLElement | null>(null);
</script>

<DropdownMenu.Root bind:open={() => isOpen, (next) => (open = next)}>
	<DropdownMenu.Trigger
		bind:ref={button}
		{disabled}
		aria-label={label}
		class={cn(
			'inline-flex h-[max(--spacing(9),var(--touch-size,0px))] min-w-(--touch-size,0px) items-center gap-2 rounded-control text-sm',
			disabled ? 'cursor-not-allowed text-ink-faint' : 'text-ink',
			variant === 'secondary' ? 'border border-line' : 'bg-transparent',
			!disabled &&
				(variant === 'secondary'
					? 'bg-surface-raised hover:border-line-strong'
					: 'hover:bg-surface-hover active:bg-surface-active data-[state=open]:bg-surface-hover'),
			square ? 'w-[max(--spacing(9),var(--touch-size,0px))] shrink-0 justify-center' : 'px-2.5',
			className
		)}
	>
		{@render trigger()}
		{#if caret ?? (variant === 'secondary' && !square)}
			<CaretDownIcon
				size="0.8em"
				weight="light"
				class={cn('shrink-0', !disabled && 'text-ink-muted')}
				aria-hidden="true"
			/>
		{/if}
	</DropdownMenu.Trigger>
	<MenuContent
		open={isOpen}
		onclose={() => (open = false)}
		trigger={button}
		{title}
		{description}
		{sheet}
		{history}
		{closeLabel}
		{align}
		sideOffset={5}
		class="min-w-48"
		{contentClass}
	>
		{@render children()}
	</MenuContent>
</DropdownMenu.Root>
