<script lang="ts">
	import { Dialog } from 'bits-ui';
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import { pillGlass, pillShape } from './pillGlass.js';
	import { getTv } from './tv.js';
	import { focusOn, isBack } from './tvFocus.js';
	import type { TvBarItem } from './types.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** The places in the middle. */
		items: TvBarItem[];
		/**
		 * The content of the menu behind the last button, such as a `PlaceMenu`. Following a link in
		 * it closes it.
		 */
		menu?: Snippet;
		/** The menu's button and its accessible name. */
		menuLabel?: string;
		/** What the search button does. Without it there is none. */
		onsearch?: () => void;
		searchLabel?: string;
		/** At the start of the bar, such as a logo. */
		start?: Snippet;
		/** At the end of the bar, such as a `PlayerPill` without buttons. */
		end?: Snippet;
		/** Whether the menu shows. */
		open?: boolean;
		/** The accessible name of the navigation. */
		label?: string;
	}

	let {
		items,
		menu,
		menuLabel = 'More',
		onsearch,
		searchLabel = 'Search',
		start,
		end,
		open = $bindable(false),
		label = 'Main',
		class: className,
		...rest
	}: Props = $props();

	const tv = getTv();
	let content = $state<HTMLElement | null>(null);

	function focusFirst(event: Event) {
		const to =
			content?.querySelector<HTMLElement>('[aria-current]') ??
			content?.querySelector<HTMLElement>('a[href], button:enabled');
		if (!to) return;
		event.preventDefault();
		focusOn(to, true);
	}

	// Escape is the dialog's own. These are what a remote sends for Back.
	function back(event: KeyboardEvent) {
		if (event.defaultPrevented || event.key === 'Escape' || !isBack(event.key)) return;
		if (event.key === 'Backspace' && (event.target as Element).matches('input, textarea')) return;
		event.preventDefault();
		event.stopPropagation();
		open = false;
	}

	function followed(event: MouseEvent) {
		if (event.metaKey || event.ctrlKey || event.shiftKey) return;
		if ((event.target as Element).closest('a[href]')) open = false;
	}

	const item =
		'flex h-[max(--spacing(9),var(--touch-size,0px))] shrink-0 items-center gap-2 rounded-[--spacing(3)] px-4 text-base font-medium whitespace-nowrap hover:bg-ink/10';
</script>

<!--
@component
The bar at the top of a `TvScreen`, for its `bar` snippet: the places, search, and a menu of
everything else. The arrows come up to the place that is open. Back closes the menu.
-->

<div
	{...rest}
	data-tv-row="current"
	class={cn(
		'grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4',
		className
	)}
>
	<div class="flex min-w-0 items-center">
		{@render start?.()}
	</div>

	<nav aria-label={label} class={cn('flex items-center gap-1 p-1', pillShape, pillGlass)}>
		{#each items as place, i (i)}
			<a
				href={place.href}
				aria-current={place.current ? 'page' : undefined}
				class={cn(item, place.current ? 'bg-ink/12 text-ink' : 'text-ink-muted')}
			>
				{place.label}
			</a>
		{/each}
		{#if menu}
			<Dialog.Root bind:open>
				<Dialog.Trigger class={cn(item, 'text-ink-muted data-[state=open]:bg-ink/12')}>
					{menuLabel}
					<CaretDownIcon class="size-3.5" weight="bold" />
				</Dialog.Trigger>
				<Dialog.Portal to={tv?.element}>
					<Dialog.Overlay class="absolute inset-0 z-30 bg-scrim" />
					<Dialog.Content
						bind:ref={content}
						onOpenAutoFocus={focusFirst}
						onkeydown={back}
						onclick={followed}
						aria-describedby={undefined}
						class="absolute top-[calc(5vh+var(--spacing)*16)] left-1/2 z-30 max-h-[calc(95vh-var(--spacing)*16-5vh)] w-[min(90%,calc(var(--spacing)*150))] -translate-x-1/2 overflow-y-auto rounded-panel border border-line bg-surface-raised p-2 text-ink shadow-panel"
					>
						<Dialog.Title class="sr-only top-0 left-0">{menuLabel}</Dialog.Title>
						{@render menu()}
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		{/if}
		{#if onsearch}
			<button
				type="button"
				aria-label={searchLabel}
				onclick={onsearch}
				class={cn(item, 'w-[max(--spacing(9),var(--touch-size,0px))] justify-center px-0 text-ink')}
			>
				<MagnifyingGlassIcon class="size-5" />
			</button>
		{/if}
	</nav>

	<div class="flex min-w-0 items-center justify-end">
		{@render end?.()}
	</div>
</div>
