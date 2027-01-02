<script lang="ts">
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import EyeSlashIcon from 'phosphor-svelte/lib/EyeSlashIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import { useSelection } from './selection.js';
	import type { MessageForm } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
		/** The article's id, which a message list finds it by. */
		id?: string;
		form?: MessageForm;
		/** The reader wrote it. */
		own?: boolean;
		/** The speaker, which also names the article. */
		name: string;
		/**
		 * Whether the name is drawn. Unset, `plain` leaves it out, `bubbles` shows it over the first of
		 * others' messages, and `rows` and `document` on the first of a run.
		 */
		showName?: boolean;
		/** Drawn in place of the name's text, such as a button that opens the speaker. */
		nameTag?: Snippet;
		/** `plain` shows it only on a message with a `summary`. */
		avatar?: Snippet;
		/** The first of a run from one speaker. See `groupMessages`. */
		first?: boolean;
		/** Small facts beside the name, such as the time. */
		facts?: Snippet;
		/** Pictures, over the text. */
		media?: Snippet;
		/** The text. Leave it out for an empty reply. */
		children?: Snippet;
		/** Takes the place of the text, the attempts, the actions and the footer while editing. */
		editor?: Snippet;
		/** Under the text, such as why a reply failed. */
		notice?: Snippet;
		attempts?: Snippet;
		actions?: Snippet;
		/**
		 * Where the `document` form has its actions: under the text, or at the end of the name's line.
		 * Without such a line, as after the first of a run, `head` puts them beside the text.
		 */
		actionsPlace?: 'foot' | 'head';
		/**
		 * Whether a touch screen shows the actions, which a press on the message changes. In a
		 * `MessageList` the list's own `selected` decides, so that one at a time does; elsewhere bind this
		 * to do the same.
		 */
		selected?: boolean;
		footer?: Snippet;
		/** The reply is still arriving: a caret follows the text. */
		streaming?: boolean;
		/** Left out of what counts, such as a message hidden from others. It stays readable. */
		dimmed?: boolean;
		dimmedLabel?: string;
		/** Makes the message fold to its name and this one line, and open on a press. */
		summary?: string;
		/** Whether a message with a `summary` is folded. Folded if unset. */
		folded?: boolean;
		/** Sets the avatar's width with `--avatar-size`, as in `[--avatar-size:3rem]`. */
		class?: string;
		/** The avatar's box, which is a square. Another `aspect-*` makes it a portrait. */
		avatarClass?: string;
		bubbleClass?: string;
		textClass?: string;
		nameClass?: string;
	}

	let {
		id,
		form = 'plain',
		own = false,
		name,
		showName,
		nameTag,
		avatar,
		first = true,
		facts,
		media,
		children,
		editor,
		notice,
		attempts,
		actions,
		actionsPlace = 'foot',
		selected = $bindable(),
		footer,
		streaming = false,
		dimmed = false,
		dimmedLabel = 'Hidden',
		summary,
		folded = $bindable(),
		class: className,
		avatarClass,
		bubbleClass,
		textClass,
		nameClass,
		onclick,
		...rest
	}: Props = $props();

	const foldable = $derived(summary !== undefined);
	const closed = $derived(foldable && (folded ?? true));
	const named = $derived(
		!foldable &&
			(showName ?? (form === 'plain' ? false : form === 'bubbles' ? !own && first : first === true))
	);
	const inRowHeader = $derived(!foldable && (named || !!facts || (!!avatar && first) || dimmed));

	const inHead = $derived(form === 'document' && !!actions && actionsPlace === 'head');
	const documentHeader = $derived(named || (!!facts && !foldable));
	const beside = $derived(inHead && !documentHeader && !editor);

	const uid = $props.id();
	const key = $derived(id ?? uid);
	const shared = useSelection();
	const chosen = $derived(!!actions && (shared ? shared.selected === key : !!selected));

	function select(next: boolean) {
		if (shared) shared.select(next ? key : undefined);
		else selected = next;
	}

	function press(event: MouseEvent & { currentTarget: EventTarget & HTMLElement }) {
		onclick?.(event);
		if (!actions || !window.matchMedia('(hover: none)').matches) return;
		const hit = (event.target as Element).closest(
			'a, button, input, textarea, select, summary, label, [role="button"]'
		);
		if (hit && event.currentTarget.contains(hit)) return;
		if (window.getSelection()?.isCollapsed === false) return;
		select(!chosen);
	}

	const bubble = $derived(
		cn(
			'max-w-full min-w-0 rounded-bubble px-3.5 py-2',
			own ? 'bg-bubble-own text-on-bubble-own' : 'bg-bubble text-on-bubble',
			form === 'bubbles' && first && (own ? 'rounded-tr-control' : 'rounded-tl-control'),
			dimmed && 'border border-dashed border-line-strong bg-transparent text-ink-muted',
			bubbleClass
		)
	);
	const small = 'flex min-w-0 max-w-full flex-wrap items-center gap-x-2 text-xs text-ink-muted';
	// Lines the first or last icon up with the text, past the space a ghost button has around it.
	const flushStart = '-ml-(--icon-gap)';
	// On a touch screen the actions may be out of the flow, and then there is nothing to move.
	const flushEnd = '[@media(hover:hover)]:-mr-(--icon-gap)';
</script>

{#snippet who(classes: string)}
	<span class={cn('min-w-0 wrap-anywhere', classes, nameClass)}>
		{#if nameTag}{@render nameTag()}{:else}{name}{/if}
	</span>
{/snippet}

{#snippet hidden()}
	{#if dimmed}
		<span class="inline-flex items-center gap-1 text-xs text-ink-muted">
			<EyeSlashIcon size={14} weight="light" aria-hidden="true" />
			{dimmedLabel}
		</span>
	{/if}
{/snippet}

{#snippet pictures()}
	{#if media}
		<div class={cn('w-full min-w-0', dimmed && 'opacity-50')}>{@render media()}</div>
	{/if}
{/snippet}

{#snippet text(classes: string | undefined = undefined)}
	<div
		class={cn(
			'min-w-0 text-chat wrap-anywhere',
			streaming && 'ky-chat-streaming',
			classes,
			textClass
		)}
	>
		{@render children?.()}
	</div>
{/snippet}

{#snippet noticeLine()}
	{#if notice}
		<div class="max-w-full min-w-0 text-sm wrap-anywhere text-ink-muted">{@render notice()}</div>
	{/if}
{/snippet}

{#snippet edit()}
	<div class="w-full min-w-0">{@render editor?.()}</div>
{/snippet}

{#snippet documentName(classes: string | undefined = undefined)}
	<div class={cn('flex min-w-0 flex-wrap items-center gap-x-2', classes)}>
		{#if named}
			{#if avatar}
				<div class={cn('aspect-square w-(--avatar-size) shrink-0 *:size-full', avatarClass)}>
					{@render avatar()}
				</div>
			{/if}
			{@render who(
				cn('text-xs font-semibold tracking-wide', own ? 'text-ink-muted' : 'text-accent-ink')
			)}
		{/if}
		{#if facts}<span class="text-xs text-ink-muted">{@render facts()}</span>{/if}
	</div>
{/snippet}

{#snippet foldLine()}
	<div class="flex min-w-0 items-center gap-2">
		{#if avatar}
			<div class={cn('aspect-square w-6 shrink-0 *:size-full', avatarClass)}>
				{@render avatar()}
			</div>
		{/if}
		{#if nameTag}
			<span
				class={cn(
					'max-w-[50%] min-w-0 shrink-0 truncate text-sm font-medium *:max-w-full *:truncate',
					nameClass
				)}
			>
				{@render nameTag()}
			</span>
		{/if}
		<button
			type="button"
			aria-expanded={!closed}
			class="flex min-h-[max(--spacing(7),var(--touch-size,0px))] min-w-0 flex-1 items-center gap-2 rounded-control text-left -outline-offset-2 transition-[background-color] duration-fast hover:bg-surface-hover active:bg-surface-active"
			onclick={() => (folded = !closed)}
		>
			{#if nameTag}
				<span class="sr-only">{name}</span>
			{:else}
				<span
					class={cn(
						'min-w-0 text-sm font-medium',
						closed ? 'max-w-[40%] shrink-0 truncate' : 'wrap-anywhere',
						nameClass
					)}
				>
					{name}
				</span>
			{/if}
			<span class="min-w-0 flex-1 truncate text-sm text-ink-muted">{closed ? summary : ''}</span>
			{#if facts}
				<span class="shrink-0 text-xs text-ink-muted">{@render facts()}</span>
			{/if}
			{@render hidden()}
			<CaretRightIcon
				size={14}
				weight="light"
				aria-hidden="true"
				class={cn(
					'shrink-0 text-ink-muted transition-transform duration-fast motion-reduce:transition-none',
					!closed && 'rotate-90'
				)}
			/>
		</button>
	</div>
{/snippet}

<!-- A press selects for touch screens only; the actions are reachable by keyboard without it. -->
<article
	{...rest}
	{id}
	aria-label={name}
	aria-busy={streaming || undefined}
	data-form={form}
	data-own={own || undefined}
	data-selected={chosen || undefined}
	onclick={press}
	class={cn(
		'[--icon-gap:calc((max(--spacing(7),var(--touch-size,0px))-1rem)/2)]',
		'group/message relative -mx-(--chat-inset,0px) min-w-0 px-(--chat-inset,0px) transition-[background-color] duration-fast',
		(form === 'rows' || form === 'bubbles') && '@container',
		form === 'plain' && 'py-2',
		form === 'bubbles' && ['[--avatar-size:--spacing(9)]', first ? 'pt-4' : 'pt-1'],
		form === 'rows' && [
			'[--avatar-size:--spacing(10)]',
			'border-b border-line px-[var(--chat-inset,--spacing(4))] py-4',
			own && 'bg-chrome'
		],
		form === 'document' && ['[--avatar-size:--spacing(6)]', first ? 'pt-8' : 'pt-3'],
		form === 'rows' ? 'data-selected:bg-surface-hover' : 'data-selected:bg-chrome',
		'data-found:bg-row-linked',
		className
	)}
>
	{#if foldable}
		{@render foldLine()}
	{/if}

	{#if closed}
		<!-- The line is the whole message. -->
	{:else if form === 'plain'}
		<div class={cn('flex min-w-0 flex-col gap-1.5', own && 'items-end', foldable && 'mt-1.5')}>
			{#if !foldable && (named || facts || dimmed)}
				<div class={small}>
					{#if named}{@render who('font-medium')}{/if}
					{@render facts?.()}
					{@render hidden()}
				</div>
			{/if}
			{@render pictures()}
			{#if editor}
				{@render edit()}
			{:else if children}
				{#if own}
					<div class={cn(bubble, 'max-w-[85%]', bubbleClass)}>{@render text()}</div>
				{:else}
					{@render text(dimmed ? 'text-ink-muted' : undefined)}
				{/if}
			{/if}
			{@render noticeLine()}
			{#if !editor && (attempts || actions || footer)}
				<div
					class={cn(
						'flex max-w-full min-w-0 flex-wrap items-center gap-2',
						own ? 'flex-row-reverse' : 'w-full'
					)}
				>
					{#if attempts || actions}
						<div
							class={cn('flex min-w-0 flex-wrap items-center gap-2', own ? flushEnd : flushStart)}
						>
							{@render attempts?.()}
							{@render actions?.()}
						</div>
					{/if}
					{#if footer}
						<div class={cn('min-w-0 text-xs text-ink-muted', !own && 'ml-auto')}>
							{@render footer()}
						</div>
					{/if}
				</div>
			{/if}
		</div>
	{:else if form === 'bubbles'}
		<div class={cn('flex min-w-0 gap-2', own && 'flex-row-reverse', foldable && 'mt-1.5')}>
			{#if avatar && !own && !foldable}
				<div class="w-(--avatar-size) shrink-0">
					{#if first}
						<div class={cn('aspect-square *:size-full', avatarClass)}>{@render avatar()}</div>
					{/if}
				</div>
			{/if}
			<div
				class={cn(
					'flex min-w-0 flex-col gap-1',
					own ? 'items-end' : 'items-start',
					// Pictures take a share of its width, so that can't come from them.
					editor ? 'flex-1' : media ? 'w-[80%]' : 'max-w-[80%]'
				)}
			>
				{#if named}
					<div class={cn(small, 'px-1')}>
						{@render who('font-medium')}
						{@render facts?.()}
					</div>
				{:else if facts && !foldable}
					<div class={cn(small, 'px-1')}>{@render facts()}</div>
				{/if}
				{@render pictures()}
				{#if editor}
					{@render edit()}
				{:else if children || actions}
					<div
						class={cn(
							'flex max-w-full min-w-0 flex-col gap-1 @min-[30rem]:items-end',
							own ? 'items-end @min-[30rem]:flex-row-reverse' : 'items-start @min-[30rem]:flex-row'
						)}
					>
						{#if children}
							<div class={bubble}>{@render text()}</div>
						{/if}
						{#if actions}<div class="shrink-0">{@render actions()}</div>{/if}
					</div>
				{/if}
				{@render noticeLine()}
				{#if !editor && (attempts || footer || (dimmed && !foldable))}
					<div class="flex max-w-full min-w-0 flex-wrap items-center gap-2 px-1">
						{#if footer}<div class="min-w-0 text-xs text-ink-muted">{@render footer()}</div>{/if}
						{#if !foldable}{@render hidden()}{/if}
						{@render attempts?.()}
					</div>
				{/if}
			</div>
		</div>
	{:else if form === 'rows'}
		{@const column = !!avatar && !foldable}
		<div
			class={cn(
				'relative flex min-w-0 flex-col gap-1.5',
				column && [
					'@min-[40rem]:pl-[calc(var(--avatar-size)+--spacing(3))]',
					first && '@min-[40rem]:min-h-(--avatar-size)'
				],
				foldable && 'mt-1.5'
			)}
		>
			{#if inRowHeader}
				<div class="flex min-w-0 items-center gap-2">
					{#if avatar && first}
						<div
							class={cn(
								'aspect-square w-6 shrink-0 *:size-full @min-[40rem]:absolute @min-[40rem]:top-0 @min-[40rem]:left-0 @min-[40rem]:w-(--avatar-size)',
								avatarClass
							)}
						>
							{@render avatar()}
						</div>
					{/if}
					<div class="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
						{#if named}{@render who('text-sm font-semibold')}{/if}
						{#if facts}<span class="text-xs text-ink-muted">{@render facts()}</span>{/if}
						{@render hidden()}
					</div>
					{#if actions && !editor}
						<div
							class={cn(
								'-my-[calc((max(--spacing(7),var(--touch-size,0px))-1.25rem)/2)] shrink-0',
								flushEnd
							)}
						>
							{@render actions()}
						</div>
					{/if}
				</div>
			{/if}
			<!-- Without a header line the actions stand beside the text, so that they cover nothing. -->
			<div class="flex min-w-0 items-start gap-2">
				<div class="flex min-w-0 flex-1 flex-col gap-1.5">
					{@render pictures()}
					{#if editor}
						{@render edit()}
					{:else if children}
						{@render text(dimmed ? 'text-ink-muted' : undefined)}
					{/if}
					{@render noticeLine()}
				</div>
				{#if actions && !editor && !inRowHeader}
					<div class={cn('shrink-0', flushEnd)}>{@render actions()}</div>
				{/if}
			</div>
			{#if !editor && (attempts || footer)}
				<div class="flex min-w-0 flex-wrap items-center gap-2">
					{#if footer}<div class="min-w-0 text-xs text-ink-muted">{@render footer()}</div>{/if}
					{#if attempts}<div class={cn('ml-auto', flushEnd)}>{@render attempts()}</div>{/if}
				</div>
			{/if}
		</div>
	{:else}
		<!-- The text stays outside every condition on the name's line: rebuilt, it would lose an opened
		     fold, and an editor what was typed. -->
		<div
			class={cn(
				'flex min-w-0 flex-col gap-2',
				foldable && 'mt-1.5',
				beside && 'grid grid-cols-[minmax(0,1fr)_auto] [:where(&>*)]:col-start-1'
			)}
		>
			{#if documentHeader}
				{#if inHead}
					<div class="flex min-w-0 items-center gap-2">
						{@render documentName('flex-1')}
						{#if !editor}
							<div class={cn('-my-(--icon-gap) shrink-0', flushEnd)}>{@render actions?.()}</div>
						{/if}
					</div>
				{:else}
					{@render documentName()}
				{/if}
			{/if}
			{@render pictures()}
			{#if editor}
				{@render edit()}
			{:else if children}
				<div class={cn('min-w-0', own && 'border-l-2 border-line-strong pl-4')}>
					{@render text(dimmed ? 'text-ink-muted' : undefined)}
				</div>
			{/if}
			{@render noticeLine()}
			{#if beside}
				<div class={cn('col-start-2 row-start-1 self-start', flushEnd)}>{@render actions?.()}</div>
			{/if}
			{#if !editor && ((actions && !inHead) || footer || attempts || (dimmed && !foldable))}
				<div class={cn('flex min-w-0 flex-wrap items-center gap-2', beside && 'col-span-full')}>
					{#if footer}<div class="min-w-0 text-xs text-ink-muted">{@render footer()}</div>{/if}
					{#if !foldable}{@render hidden()}{/if}
					{#if actions && !inHead}
						<div class={cn(!footer && flushStart)}>{@render actions()}</div>
					{/if}
					{#if attempts}<div class={cn('ml-auto', flushEnd)}>{@render attempts()}</div>{/if}
				</div>
			{/if}
		</div>
	{/if}
</article>

<style>
	/* The caret follows the last text: the element itself while it holds no block, else its last
	   block, at most four levels down, and only one that holds no further block. */
	:global {
		.ky-chat-streaming:not(
				:has(> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div, ul, ol, pre, table))
			)::after,
		.ky-chat-streaming
			> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div):last-child:not(
				:has(> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div, ul, ol, pre, table))
			)::after,
		.ky-chat-streaming
			> :last-child
			> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div):last-child:not(
				:is(pre, table) *,
				:has(> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div, ul, ol, pre, table))
			)::after,
		.ky-chat-streaming
			> :last-child
			> :last-child
			> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div):last-child:not(
				:is(pre, table) *,
				:has(> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div, ul, ol, pre, table))
			)::after,
		.ky-chat-streaming
			> :last-child
			> :last-child
			> :last-child
			> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div):last-child:not(
				:is(pre, table) *,
				:has(> :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, div, ul, ol, pre, table))
			)::after,
		/* After a code block or a table it has a line of its own. */
		.ky-chat-streaming:has(> :is(pre, table):last-child)::after,
		.ky-chat-streaming:has(> :last-child > :is(pre, table):last-child)::after,
		.ky-chat-streaming:has(> :last-child > :last-child > :is(pre, table):last-child)::after,
		.ky-chat-streaming:has(
				> :last-child > :last-child > :last-child > :is(pre, table):last-child
			)::after {
			content: '';
			display: inline-block;
			width: 0.5em;
			height: 1em;
			margin-left: 2px;
			vertical-align: text-bottom;
			background: var(--color-accent-ink);
			animation: ky-chat-caret 1s steps(1) infinite;
		}

		.ky-chat-streaming:has(> :is(pre, table):last-child)::after,
		.ky-chat-streaming:has(> :last-child > :is(pre, table):last-child)::after,
		.ky-chat-streaming:has(> :last-child > :last-child > :is(pre, table):last-child)::after,
		.ky-chat-streaming:has(
				> :last-child > :last-child > :last-child > :is(pre, table):last-child
			)::after {
			display: block;
			margin: 2px 0 0;
		}

		@media (prefers-reduced-motion: reduce) {
			.ky-chat-streaming::after,
			.ky-chat-streaming *::after {
				animation: none !important;
			}
		}
	}

	@keyframes -global-ky-chat-caret {
		50% {
			opacity: 0;
		}
	}
</style>
