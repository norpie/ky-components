<script lang="ts">
	import CaretUpIcon from 'phosphor-svelte/lib/CaretUpIcon';
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import { untrack, type Component, type Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import IconButton from '../IconButton.svelte';
	import Popover from '../Popover.svelte';
	import type { IconProps } from '../types.js';
	import { pillGlass, pillPart, pillShape } from './pillGlass.js';
	import type { PillTab } from './types.js';

	interface Props extends HTMLAttributes<HTMLElement> {
		/** Where the reader is: named at the start of the pill, and alone on a phone without tabs. */
		place: { label: string; icon: Component<IconProps> };
		/** What is one step down from the place. */
		tabs?: PillTab[];
		/**
		 * The content of the menu that the place opens, such as a `PlaceMenu`. Following a link in it
		 * closes it.
		 */
		menu?: Snippet;
		/** The menu's accessible name. */
		menuLabel?: string;
		/** Whether the menu shows. Set it to open the menu from a button of your own. */
		open?: boolean;
		/** What the search button does. It shows from the `md` breakpoint on. */
		onsearch?: () => void;
		/** In place of `onsearch`, a link. */
		searchHref?: string;
		searchLabel?: string;
		/** The name of the place before this one, shown by a swipe to the right. */
		previous?: string;
		/** The name of the place after this one, shown by a swipe to the left. */
		next?: string;
		/** Called by a swipe on the pill, towards `previous` (-1) or `next` (1). */
		onstep?: (direction: -1 | 1) => void;
		/** The accessible name of the navigation. */
		label?: string;
	}

	let {
		place,
		tabs = [],
		menu,
		menuLabel = 'Menu',
		open = $bindable(false),
		onsearch,
		searchHref,
		searchLabel = 'Search',
		previous,
		next,
		onstep,
		label = 'Main',
		class: className,
		...rest
	}: Props = $props();

	const tabbed = $derived(tabs.length > 0);
	const searches = $derived(searchHref !== undefined || !!onsearch);
	const Icon = $derived(place.icon);

	let anchor = $state<HTMLElement | null>(null);
	let placeButton = $state<HTMLElement | null>(null);
	let opener: Element | null = null;

	// What had the focus when the menu opened, which may be a button of the host's.
	$effect.pre(() => {
		if (open) opener = document.activeElement;
	});

	// The popover gives the focus to its anchor, which hands it on.
	function handBack() {
		const to = opener instanceof HTMLElement && opener !== document.body ? opener : placeButton;
		to?.focus({ preventScroll: true });
	}

	function followed(event: MouseEvent) {
		if (event.metaKey || event.ctrlKey || event.shiftKey) return;
		if ((event.target as Element).closest('a[href]')) open = false;
	}

	/** How far a finger has to go for a step. */
	const FAR = 64;

	let drag = $state(0);
	let start: { x: number; y: number } | undefined;
	let swiped = false;

	const towards = $derived(drag < 0 ? next : previous);
	const preview = $derived(Math.abs(drag) > 12 ? towards : undefined);
	const armed = $derived(Math.abs(drag) >= FAR);
	const offset = $derived(towards ? Math.max(-48, Math.min(48, drag / 2)) : 0);

	// Where the pill doesn't name the place, a new one's name shows over it for a moment.
	const at = $derived(place.label);
	let was = untrack(() => place.label);
	let arrived = $state('');
	let announcing = $state(false);

	$effect(() => {
		const name = at;
		if (name === was) return;
		was = name;
		const show = untrack(() => tabbed) && matchMedia('(width < 48rem)').matches;
		announcing = show;
		if (!show) return;
		arrived = name;
		const timer = setTimeout(() => (announcing = false), 1000);
		return () => clearTimeout(timer);
	});

	function down(event: PointerEvent) {
		swiped = false;
		if (!onstep || event.pointerType === 'mouse' || !event.isPrimary) return;
		start = { x: event.clientX, y: event.clientY };
	}

	function move(event: PointerEvent) {
		if (!start || !event.isPrimary) return;
		const x = event.clientX - start.x;
		if (!swiped && (Math.abs(x) <= 8 || Math.abs(x) < Math.abs(event.clientY - start.y))) return;
		swiped = true;
		// The swipe's own preview takes the bubble.
		announcing = false;
		arrived = '';
		drag = x;
	}

	function end(event: PointerEvent) {
		if (!event.isPrimary) return;
		if (event.type === 'pointerup' && towards && armed) onstep?.(drag < 0 ? 1 : -1);
		start = undefined;
		drag = 0;
	}

	// A swipe that ends on a tab must not press it. A press by keyboard has no `detail`.
	function swallow(event: MouseEvent) {
		if (!swiped || !event.detail) return;
		event.preventDefault();
		event.stopPropagation();
	}

	const hover = 'hover:bg-ink/10 hover:text-ink';
</script>

<!--
@component
The pill that names where the reader is. From the `md` breakpoint it holds the place, which opens
the menu, then the tabs and search. Below that it holds the tabs alone, so open the menu and the
search from buttons of your own; without tabs it holds the place. A sideways swipe on it steps to
the place before or after. Below `md`, a change of `place.label` shows the new name over the pill.
The search button needs a `TooltipProvider`.
-->

{#snippet placeContent()}
	<span aria-hidden="true" class="flex shrink-0 *:size-5">
		<Icon weight="fill" />
	</span>
	<span class="max-w-40 truncate">{place.label}</span>
{/snippet}

{#snippet divider()}
	<span aria-hidden="true" class="mx-1 h-7 w-px shrink-0 bg-line max-md:hidden"></span>
{/snippet}

<nav
	aria-label={label}
	{...rest}
	class={cn(
		'relative flex min-h-15 max-w-full min-w-0 translate-x-(--drag) touch-pan-y items-center p-1.5 select-none motion-reduce:translate-x-0',
		pillShape,
		drag === 0 && 'transition-[translate] duration-base ease-move',
		pillGlass,
		className
	)}
	style:--drag="{offset}px"
	style:--tabs={tabs.length || 1}
	onpointerdown={down}
	onpointermove={move}
	onpointerup={end}
	onpointercancel={end}
	onclickcapture={swallow}
>
	<span
		aria-hidden="true"
		class={cn(
			'pointer-events-none absolute bottom-full left-1/2 mb-2 flex -translate-x-1/2 items-center gap-1.5 rounded-control px-3 py-1 text-sm whitespace-nowrap text-ink transition-opacity duration-base',
			pillGlass,
			armed && preview && 'font-semibold',
			preview || announcing ? 'opacity-100' : 'opacity-0',
			// A window widened while the name shows has it in the pill.
			!preview && 'md:hidden'
		)}
		data-pill-preview
	>
		{#if preview && drag > 0}<CaretLeftIcon class="size-3.5" />{/if}
		{preview ?? arrived}
		{#if preview && drag < 0}<CaretRightIcon class="size-3.5" />{/if}
	</span>

	<div class="flex min-w-0 items-center gap-1">
		{#if menu}
			<Popover
				bind:open
				{anchor}
				label={menuLabel}
				align="start"
				class="w-[min(--spacing(150),var(--bits-floating-available-width))]"
			>
				{#snippet trigger(props)}
					<button
						{...props}
						bind:this={placeButton}
						type="button"
						aria-label="{place.label}, {menuLabel}"
						aria-current={tabbed ? undefined : 'page'}
						class={cn(
							'flex h-12 shrink-0 items-center gap-2.5 pr-3.5 pl-4 text-base font-medium text-ink hover:bg-ink/10 data-[state=open]:bg-ink/12',
							pillPart,
							tabbed
								? 'max-md:hidden'
								: 'max-md:flex-col max-md:justify-center max-md:gap-0.5 max-md:px-5 max-md:text-2xs'
						)}
					>
						{@render placeContent()}
						<span aria-hidden="true" class={cn('flex text-ink-muted', !tabbed && 'max-md:hidden')}>
							<CaretUpIcon
								class={cn(
									'size-3.5 transition-[rotate] duration-base motion-reduce:transition-none',
									open && 'rotate-180'
								)}
								weight="bold"
							/>
						</span>
					</button>
				{/snippet}
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions (the links are what is pressed) -->
				<div onclick={followed}>{@render menu()}</div>
			</Popover>
		{:else}
			<span
				aria-current={tabbed ? undefined : 'page'}
				class={cn(
					'flex h-12 shrink-0 items-center gap-2.5 px-4 text-base font-medium text-ink',
					pillPart,
					tabbed
						? 'max-md:hidden'
						: 'max-md:flex-col max-md:justify-center max-md:gap-0.5 max-md:px-5 max-md:text-2xs'
				)}
			>
				{@render placeContent()}
			</span>
		{/if}

		{#if tabbed}
			{@render divider()}
			<!-- Equal columns, so that the mark of the current tab is one size wherever it is. -->
			<div class="grid min-w-0 auto-cols-[minmax(0,1fr)] grid-flow-col gap-1">
				{#each tabs as tab, i (i)}
					{@const TabIcon = tab.icon}
					<svelte:element
						this={tab.href === undefined ? 'button' : 'a'}
						href={tab.href}
						type={tab.href === undefined ? 'button' : undefined}
						role={tab.href === undefined ? 'button' : 'link'}
						draggable="false"
						onclick={tab.onclick}
						aria-current={tab.current ? 'page' : undefined}
						class={cn(
							// The last bound is the pill's room shared out, so that five or six tabs stay in it.
							'flex h-12 min-w-[min(--spacing(17),18vw,(100vw-var(--spacing)*9)/var(--tabs)-var(--spacing))] flex-col items-center justify-center gap-0.5 px-1.5 text-2xs md:min-w-21 md:px-3.5',
							pillPart,
							tab.current ? 'bg-ink/12 text-ink' : ['text-ink-muted', hover]
						)}
					>
						<span aria-hidden="true" class="flex shrink-0 *:size-5">
							<TabIcon weight={tab.current ? 'fill' : 'light'} />
						</span>
						<span class="w-full truncate text-center">{tab.label}</span>
					</svelte:element>
				{/each}
			</div>
		{/if}

		{#if searches}
			{@render divider()}
			<IconButton
				label={searchLabel}
				icon={MagnifyingGlassIcon}
				tooltipSide="right"
				href={searchHref}
				onclick={searchHref === undefined ? onsearch : undefined}
				class={cn('size-12 text-ink max-md:hidden [&_svg]:size-5', pillPart)}
			/>
		{/if}
	</div>

	{#if menu}
		<span
			bind:this={anchor}
			tabindex="-1"
			aria-hidden="true"
			class="pointer-events-none absolute inset-0"
			onfocus={handBack}
		></span>
	{/if}
</nav>
