<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLLiAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import {
		holdMiddle,
		isPassedOn,
		linkedRow,
		pressRow,
		ringRow,
		rowClass,
		trackPress,
		unringRow
	} from './row.js';

	interface Props extends Omit<HTMLLiAttributes, 'value'> {
		/** The row's name. It is the only link in the row, and only when `href` is set. */
		title: string;
		/** Makes the title a link. */
		href?: string;
		/** Where the title's link opens, such as `_blank` for a new tab. */
		target?: HTMLAnchorAttributes['target'];
		/** The title's link's `rel`, such as `noreferrer` for an address elsewhere. */
		rel?: HTMLAnchorAttributes['rel'];
		/**
		 * Makes the title a button, and a press anywhere in the row, but on a control or selected text,
		 * calls this. For a row that opens something in the page, such as a dialog; `href` wins if both
		 * are given. Use `href` for what has an address of its own, since a link can be opened in a new
		 * tab, copied and bookmarked.
		 */
		onopen?: () => void;
		/** Short facts under the title, such as a date or a count: one muted line that wraps. */
		meta?: string[];
		/** Drawn after the title on its line, such as a `StatusBadge`. */
		badge?: Snippet;
		/** The row's figure, at its end. */
		value?: string | Snippet;
		/** The line under the figure. */
		note?: string | Snippet;
		/** Tinted until it is unset, and marked with `data-selected`. */
		selected?: boolean;
		/**
		 * The row that a link led to. When it turns true, or is at mount, the row is scrolled to the
		 * middle, takes the focus and is tinted for three seconds.
		 */
		linked?: boolean;
		/**
		 * A press anywhere in the row, but on a control or selected text, presses the title's link,
		 * with the modifier keys held. The focus ring of that link goes round the row. A middle-click
		 * there opens the link in a new tab; a right-click gets the page's own menu.
		 */
		pressable?: boolean;
		/**
		 * Before the title and the lines under it, such as an icon or a picture. Never shrunk and
		 * vertically centred. It holds no link or button: a `pressable` row takes its first link for
		 * the title's.
		 */
		leading?: Snippet;
		/** Trailing, vertically centred and never shrunk: a button or a `TextAction`. */
		action?: Snippet;
		/** Extra body under the meta line. */
		children?: Snippet;
	}

	let {
		title,
		href,
		target,
		rel,
		onopen,
		meta,
		badge,
		value,
		note,
		selected = false,
		linked = false,
		pressable = false,
		leading,
		action,
		children,
		tabindex,
		onclick,
		onauxclick,
		onmousedown,
		onfocusin,
		onfocusout,
		class: className,
		...rest
	}: Props = $props();

	// Kept once it was linked: taking `tabindex` away from a focused row would drop its focus.
	let wasLinked = false;
	const focusable = $derived.by(() => {
		if (linked) wasLinked = true;
		return wasLinked;
	});

	type RowEvent<E> = E & { currentTarget: EventTarget & HTMLLIElement };

	const opens = $derived(!!onopen && !href);
	// A button has no new tab to open, so a middle-click stays the page's own.
	const newTab = $derived(pressable && !opens);
	const pressed = $derived(pressable || opens);
	const selector = $derived(opens ? '[data-row-open]' : undefined);

	function click(event: RowEvent<MouseEvent>) {
		if (isPassedOn(event)) return;
		onclick?.(event);
		if (pressed) pressRow(event, selector);
	}

	function auxclick(event: RowEvent<MouseEvent>) {
		onauxclick?.(event);
		if (newTab) pressRow(event);
	}

	function mousedown(event: RowEvent<MouseEvent>) {
		onmousedown?.(event);
		if (newTab) holdMiddle(event);
	}
</script>

{#snippet text(content: string | Snippet)}
	{#if typeof content === 'string'}{content}{:else}{@render content()}{/if}
{/snippet}

<!-- -1, so that a linked row can be focused from script; anything else is the caller's. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<li
	{...rest}
	tabindex={tabindex ?? (focusable ? -1 : undefined)}
	data-selected={selected || undefined}
	class={cn(
		'flex items-center gap-3 px-3 py-3',
		rowClass({ selected, pressable: pressed, hover: pressed }),
		// In a `<fieldset disabled>`.
		opens && 'has-[[data-row-open]:disabled]:cursor-auto',
		opens && !selected && 'not-data-linked:has-[[data-row-open]:disabled]:hover:bg-transparent',
		className
	)}
	onclick={click}
	onauxclick={auxclick}
	onmousedown={mousedown}
	onfocusin={(event) => {
		if (pressed) ringRow(event, selector);
		onfocusin?.(event);
	}}
	onfocusout={(event) => {
		unringRow(event);
		onfocusout?.(event);
	}}
	{@attach linkedRow(linked)}
	{@attach trackPress}
>
	{#if leading}
		<div class="shrink-0">{@render leading()}</div>
	{/if}
	<div class="flex min-w-0 flex-1 flex-col gap-1">
		<div class="flex flex-wrap items-center gap-x-2 gap-y-1">
			{#if href}
				<a
					{href}
					{target}
					{rel}
					class="min-w-0 rounded-control font-medium wrap-anywhere text-link hover:underline"
				>
					{title}
				</a>
			{:else if opens}
				<button
					type="button"
					data-row-open
					class="min-w-0 rounded-control text-left font-medium wrap-anywhere text-link enabled:hover:underline"
					onclick={() => onopen?.()}
				>
					{title}
				</button>
			{:else}
				<span class="min-w-0 font-medium wrap-anywhere text-ink">{title}</span>
			{/if}
			{#if badge}{@render badge()}{/if}
		</div>
		{#if meta && meta.length > 0}
			<div class="flex flex-wrap gap-x-4 gap-y-0.5 text-sm text-ink-muted tabular-nums">
				{#each meta as fact, index (index)}
					<span class="min-w-0 wrap-anywhere">{fact}</span>
				{/each}
			</div>
		{/if}
		{#if children}{@render children()}{/if}
	</div>
	{#if value || note}
		<div class="max-w-1/2 text-right wrap-break-word tabular-nums">
			{#if value}
				<div class="text-base text-ink">{@render text(value)}</div>
			{/if}
			{#if note}
				<div class="text-sm text-ink-muted">{@render text(note)}</div>
			{/if}
		</div>
	{/if}
	{#if action}
		<div class="shrink-0">{@render action()}</div>
	{/if}
</li>
