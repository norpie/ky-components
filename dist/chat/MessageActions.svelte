<script lang="ts">
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Menu from '../Menu.svelte';
	import TooltipSideScope from '../TooltipSideScope.svelte';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** The accessible name of the group. */
		label?: string;
		/** The buttons, each an `IconButton` with `size="sm"`. */
		children?: Snippet;
		/** What doesn't fit beside them, as `MenuItem`s. */
		more?: Snippet;
		moreLabel?: string;
		/** Whether that menu is open. */
		menuOpen?: boolean;
		/** Whether Back closes the menu where it is a sheet. */
		history?: boolean;
		/** Closes the menu where it is a sheet. */
		closeLabel?: string;
		/** The edge of its button that the menu lines up with. `end` suits the reader's own message. */
		align?: 'start' | 'end';
		/** Shown without hover or selection, such as under a reply that has no text. */
		always?: boolean;
		class?: string;
	}

	let {
		label = 'Message actions',
		children,
		more,
		moreLabel = 'More actions',
		menuOpen = $bindable(),
		history = true,
		closeLabel,
		align = 'start',
		always = false,
		class: className,
		...rest
	}: Props = $props();
</script>

<!-- Without hover, focus alone must not show it: pressing a button in one message would hide another's
     bar, which moved the button before the finger was lifted. Keyboard focus does show it. -->
<div
	{...rest}
	role="group"
	aria-label={label}
	class={cn(
		'flex items-center gap-0.5',
		!always && [
			'opacity-0 transition-opacity duration-fast group-focus-within/message:opacity-100 group-hover/message:opacity-100 focus-within:opacity-100 hover:opacity-100 has-[[aria-expanded=true]]:opacity-100',
			'[@media(hover:none)]:sr-only [@media(hover:none)]:top-0 [@media(hover:none)]:left-0 [@media(hover:none)]:opacity-100',
			'[@media(hover:none)]:group-data-selected/message:not-sr-only [@media(hover:none)]:has-[:focus-visible]:not-sr-only [@media(hover:none)]:has-[[aria-expanded=true]]:not-sr-only'
		],
		className
	)}
>
	<!-- At the side a tooltip would cover the next button. -->
	<TooltipSideScope side="bottom">{@render children?.()}</TooltipSideScope>
	{#if more}
		<Menu
			bind:open={menuOpen}
			{history}
			label={moreLabel}
			{closeLabel}
			{align}
			variant="ghost"
			square
			class="h-[max(--spacing(7),var(--touch-size,0px))] w-[max(--spacing(7),var(--touch-size,0px))] text-ink-muted"
		>
			{#snippet trigger()}
				<DotsThreeIcon size={16} weight="light" aria-hidden="true" />
			{/snippet}
			{@render more()}
		</Menu>
	{/if}
</div>
