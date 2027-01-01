<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import Eyebrow from './Eyebrow.svelte';
	import { holdMiddle, isPassedOn, pressRow, ringRow, trackPress, unringRow } from './row.js';
	import type { IconProps } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
		children: Snippet;
		/** Small uppercase kicker above the title. */
		eyebrow?: string;
		title?: string;
		/**
		 * Makes the title a link, and a press anywhere in the panel, but on a control or selected
		 * text, presses it. A middle-click there opens it in a new tab; a right-click gets the page's
		 * own menu. Needs a title.
		 */
		href?: string;
		/** Where the title's link opens, such as `_blank` for a new tab. */
		target?: HTMLAnchorAttributes['target'];
		/** The title's link's `rel`, such as `noreferrer` for an address elsewhere. */
		rel?: HTMLAnchorAttributes['rel'];
		/** Muted text under the title. */
		description?: string;
		/** Before the title and its text, for a logo. */
		leading?: Snippet;
		/** Drawn muted, on the title's own line. Needs a title to sit beside. */
		icon?: Component<IconProps>;
		/** Set when the panel's own aria-labelledby should point at the heading. */
		titleId?: string;
		/** The title's heading level. */
		as?: 'h1' | 'h2' | 'h3';
		/** The title's text size. `sm` is for a panel inside a panel. */
		size?: 'base' | 'sm';
		/** Of the title, such as `font-mono` for the name of a machine. */
		titleClass?: string;
		/** Rendered opposite the title: a text action, a badge, a caption. */
		action?: Snippet;
		/**
		 * At the left of a row under a line at the panel's foot: how the panel's object stands. It is
		 * announced when it changes.
		 */
		status?: Snippet;
		/** Buttons at the right of the foot's row. On a phone they share its width. */
		footer?: Snippet;
		/** No padding on the panel; the header keeps its inset, so a list can meet the edges below it. */
		flush?: boolean;
		class?: string;
	}

	let {
		children,
		eyebrow,
		title,
		href,
		target,
		rel,
		description,
		leading,
		icon: Icon,
		titleId,
		as = 'h2',
		size = 'base',
		titleClass,
		action,
		status,
		footer,
		flush = false,
		class: className,
		...rest
	}: Props = $props();

	// The title's link, which is not the panel's first where `leading` holds one.
	const TITLE_LINK = 'a[data-panel-link]';

	const linked = $derived(!!href && !!title);

	// On the panel only while it is a link. A focused title link that goes away with it reports no
	// `focusout`, so the ring is taken off here.
	const linkPanel: Attachment<HTMLElement> = (panel) => {
		const untrackPress = trackPress(panel);
		return () => {
			untrackPress?.();
			delete panel.dataset.ringed;
		};
	};

	// Only on a panel that is a link, and around any handlers among the caller's own attributes.
	const handlers = $derived.by((): HTMLAttributes<HTMLElement> => {
		if (!linked) return {};
		return {
			onclick: (event) => {
				if (isPassedOn(event)) return;
				rest.onclick?.(event);
				pressRow(event, TITLE_LINK);
			},
			onauxclick: (event) => {
				rest.onauxclick?.(event);
				pressRow(event, TITLE_LINK);
			},
			onmousedown: (event) => {
				rest.onmousedown?.(event);
				holdMiddle(event, TITLE_LINK);
			},
			onfocusin: (event) => {
				ringRow(event, TITLE_LINK);
				rest.onfocusin?.(event);
			},
			onfocusout: (event) => {
				unringRow(event);
				rest.onfocusout?.(event);
			}
		};
	});
</script>

<!-- A border and no fill: in the dark scheme `surface-raised` controls would disappear on a panel
     of that colour. Padding and the gap under the header are the panel's, not the caller's.
     `flush` removes the panel's padding for content that meets its own edge, and the header keeps
     its inset. A panel with no header says `p-0` instead, and tailwind-merge lets that win.
     Setting rows bring their own padding, so the panel takes less under the last one, through a
     property so that the caller's padding still wins. -->
<section
	class={cn(
		'min-w-0 rounded-panel border border-line p-5 pb-(--panel-pb) [--panel-pb:--spacing(5)] [&:has(>[data-setting-row]:last-child)]:[--panel-pb:--spacing(2)]',
		flush && 'p-0',
		linked &&
			'cursor-pointer hover:border-line-strong data-ringed:outline-2 data-ringed:outline-offset-2 data-ringed:outline-focus data-ringed:outline-solid [&_[data-row-link]]:outline-hidden!',
		className
	)}
	aria-labelledby={titleId}
	{...rest}
	{...handlers}
	{@attach linked && linkPanel}
>
	{#if eyebrow || title || description || leading || action}
		<!-- The gap sits under the header rather than over the children: wrapping the
		     children would put a div between the panel and a flex or grid child that is
		     sized by it, which is how the chart panel gives its plot the height left over.
		     `shrink-0` is there for the same reason. -->
		<div
			class={cn(
				'mb-4 flex shrink-0 justify-between gap-3.5',
				leading ? 'items-center' : 'items-start',
				flush && 'px-5 pt-5'
			)}
		>
			<div class="flex min-w-0 items-center gap-3">
				{#if leading}<div class="shrink-0">{@render leading()}</div>{/if}
				<div class="min-w-0">
					{#if eyebrow}<Eyebrow>{eyebrow}</Eyebrow>{/if}
					{#if title}
						<svelte:element
							this={as}
							id={titleId}
							class={cn(
								'flex items-center gap-2 font-semibold wrap-anywhere text-ink',
								eyebrow && 'mt-1',
								size === 'sm' ? 'text-sm' : as === 'h1' ? 'text-2xl' : 'text-base',
								titleClass
							)}
						>
							<!-- Sized in em rather than the 19px the rail buttons use, so the icon grows with
							     the heading it is set against and with a host that moves its root font size. -->
							{#if Icon}
								<span class="shrink-0 text-ink-muted"><Icon size="1.15em" weight="light" /></span>
							{/if}
							{#if linked}
								<a {href} {target} {rel} data-panel-link class="min-w-0 text-inherit">{title}</a>
							{:else}
								{title}
							{/if}
						</svelte:element>
					{/if}
					{#if description}
						<p class="mt-0.5 text-xs wrap-anywhere text-ink-muted">{description}</p>
					{/if}
				</div>
			</div>
			{#if action}{@render action()}{/if}
		</div>
	{/if}
	{@render children()}
	{#if status || footer}
		<!-- The negative margins carry the line across the panel's padding to its border. -->
		<div
			class={cn(
				'mt-5 flex shrink-0 flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-line px-5 py-3 [[data-setting-row]+&]:mt-0',
				!flush && '-mx-5 -mb-5'
			)}
		>
			{#if status}
				<div role="status" class="min-w-0 text-sm wrap-anywhere text-ink-muted max-md:basis-full">
					{@render status()}
				</div>
			{/if}
			{#if footer}
				<div
					class="ml-auto flex flex-wrap items-center justify-end gap-2 max-md:w-full max-md:[&>a]:flex-1 max-md:[&>button]:flex-1"
				>
					{@render footer()}
				</div>
			{/if}
		</div>
	{/if}
</section>
