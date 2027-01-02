<script lang="ts">
	import CaretDoubleLeftIcon from 'phosphor-svelte/lib/CaretDoubleLeftIcon';
	import CaretDoubleRightIcon from 'phosphor-svelte/lib/CaretDoubleRightIcon';
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import { untrack, type Component } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import Button from './Button.svelte';
	import { cn } from './cn.js';
	import type { IconProps } from './types.js';

	type Target = string | ((event: MouseEvent) => void) | null | undefined;

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'aria-label'> {
		/**
		 * Where "First page" goes: a URL for a link, or a callback. Without one it is disabled. With
		 * `page` and `pages` the control is drawn only when this is passed, even as `null`.
		 */
		first?: Target;
		/**
		 * Where "Previous page" goes, in the same way. Always drawn with `page` and `pages`; without
		 * them, only when passed, even as `null`.
		 */
		previous?: Target;
		/** Where "Next page" goes, in the same way. */
		next?: Target;
		/** Disables every control, while a page loads. */
		busy?: boolean;
		/** The current page, from 1. With `pages`, the Pager shows "Page 3 of 12". */
		page?: number;
		/** How many pages there are. With `page`; a single page draws nothing. */
		pages?: number;
		/**
		 * How many rows the pages before this one hold. With `limit`, the Pager shows "1 to 11 of 214"
		 * and draws its controls as icons; the targets come from `onpage` or `pageHref` in place of
		 * `first`, `previous` and `next`.
		 */
		offset?: number;
		/** How many rows a page holds. */
		limit?: number;
		/** How many rows there are; `null` while that is not known. A single page draws nothing. */
		total?: number | null;
		/**
		 * Goes to the page that starts at `offset`. Also called with the last page when `offset` is past
		 * `total`, so set `busy` while `total` still counts the rows of the query before.
		 */
		onpage?: (offset: number) => void;
		/**
		 * The URL of the page that starts at `offset`, for links in place of buttons. With an offset
		 * past the end the Pager doesn't navigate: the app follows a link or redirects.
		 */
		pageHref?: (offset: number) => string;
		firstLabel?: string;
		previousLabel?: string;
		nextLabel?: string;
		/** For the control that the `offset` form adds, to the last page. */
		lastLabel?: string;
		/** Accessible name of the navigation. */
		label?: string;
	}

	let {
		first,
		previous,
		next = null,
		busy = false,
		page,
		pages,
		offset = 0,
		limit,
		total = null,
		onpage,
		pageHref,
		firstLabel = 'First page',
		previousLabel = 'Previous page',
		nextLabel = 'Next page',
		lastLabel = 'Last page',
		label = 'Pages',
		class: className,
		...rest
	}: Props = $props();

	// A control without a target is the same element as the other one, so that the control just pressed
	// keeps its focus when its target goes away. With no target at all, as while a page loads, both stay
	// what they were.
	let wereLinks = false;
	const links = $derived.by(() => {
		if (limit !== undefined) return pageHref !== undefined;
		const targets = [first, previous, next];
		if (targets.some((target) => typeof target === 'string')) wereLinks = true;
		else if (targets.some((target) => typeof target === 'function')) wereLinks = false;
		return wereLinks;
	});

	const counted = $derived(page !== undefined && pages !== undefined);

	// The `offset` form.
	const ranged = $derived(limit !== undefined && limit > 0);
	const count = $derived(ranged && total !== null ? Math.ceil(total / limit!) : null);
	const lastOffset = $derived(count === null ? null : Math.max(count - 1, 0) * limit!);
	const past = $derived(total !== null && offset > 0 && offset >= total);
	// First and Last stay while a page is read and `total` is not known, or a focused one would lose
	// its focus.
	let hadEnds = false;
	const ends = $derived.by(() => {
		if (count !== null) hadEnds = count > 2;
		return hadEnds;
	});
	// Reads `ends` every time, so that it follows a count that draws nothing too.
	const single = $derived(!ends && total !== null && offset === 0 && total <= limit!);
	const figure = (value: number) => value.toLocaleString('en');

	// Rows went away under this page, or an old URL names one too far. A total that is loading
	// belongs to the query before, so it is not acted on. With links the app redirects, as only its
	// router can do that without loading the page again.
	$effect(() => {
		if (!ranged || !past || busy || pageHref) return;
		const target = lastOffset!;
		untrack(() => onpage?.(target));
	});

	function to(target: number, there: boolean): Target {
		if (!there) return null;
		return pageHref ? pageHref(target) : () => onpage?.(target);
	}
</script>

<!--
	A control that is off stays focusable, so a keyboard user keeps their place while a page loads. The
	tabindex is there for both states: Chrome drops the focus of a link when the attribute is removed.
-->
{#snippet control(target: Target, text: string, Icon: Component<IconProps> | undefined)}
	{@const off = busy || target === null || target === undefined}
	{@const look = Icon ? 'w-[max(--spacing(9),var(--touch-size,0px))] px-0' : undefined}
	{@const name = Icon ? text : undefined}
	{#if links && typeof target !== 'function'}
		<Button
			href={target ?? ''}
			disabled={off}
			tabindex={0}
			class={look}
			aria-label={name}
			title={name}
		>
			{#if Icon}<Icon size={18} weight="light" />{:else}{text}{/if}
		</Button>
	{:else}
		<Button
			aria-disabled={off || undefined}
			class={look}
			aria-label={name}
			title={name}
			onclick={(event) => {
				if (!off && typeof target === 'function') target(event);
			}}
		>
			{#if Icon}<Icon size={18} weight="light" />{:else}{text}{/if}
		</Button>
	{/if}
{/snippet}

{#if ranged}
	{#if !single}
		<nav
			{...rest}
			aria-label={label}
			class={cn('flex flex-wrap items-center justify-between gap-4 md:justify-end', className)}
		>
			<span aria-live="polite" class="text-sm whitespace-nowrap text-ink-muted tabular-nums">
				{#if total !== null && !past}
					{figure(offset + 1)} to {figure(Math.min(offset + limit!, total))} of {figure(total)}
				{/if}
			</span>
			<div class="flex gap-2 max-md:ml-auto">
				{#if ends}
					{@render control(to(0, offset > 0), firstLabel, CaretDoubleLeftIcon)}
				{/if}
				{@render control(
					to(past ? lastOffset! : Math.max(offset - limit!, 0), offset > 0),
					previousLabel,
					CaretLeftIcon
				)}
				{@render control(
					to(offset + limit!, total !== null && offset + limit! < total),
					nextLabel,
					CaretRightIcon
				)}
				{#if ends}
					{@render control(
						to(lastOffset ?? 0, past || (total !== null && offset + limit! < total)),
						lastLabel,
						CaretDoubleRightIcon
					)}
				{/if}
			</div>
		</nav>
	{/if}
{:else if !counted || pages! > 1}
	<nav {...rest} aria-label={label} class={cn('flex flex-wrap items-center gap-2', className)}>
		{#if !counted || first !== undefined}
			{@render control(first, firstLabel, undefined)}
		{/if}
		{#if counted || previous !== undefined}
			{@render control(previous, previousLabel, undefined)}
		{/if}
		{#if counted}
			<span aria-live="polite" class="text-sm whitespace-nowrap text-ink-muted tabular-nums">
				Page {page} of {pages}
			</span>
		{/if}
		{@render control(next, nextLabel, undefined)}
	</nav>
{/if}
