<script lang="ts">
	import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import SettingsNav from './SettingsNav.svelte';
	import type { SettingsGroup } from './types.js';

	interface Props {
		groups: SettingsGroup[];
		/** The page's heading. Defaults to the active link's label. */
		title?: string;
		/** One sentence under the title. */
		summary?: string;
		/** Opposite the title. */
		actions?: Snippet;
		/**
		 * For the address of the settings themselves: a phone shows the heading `listTitle` and the
		 * list of pages, while a wide window still shows the rail and a page beside it.
		 */
		list?: boolean;
		/** The list's heading on a phone, and the navigation's name. */
		listTitle?: string;
		/** Where a phone's back arrow leads: the address of the list. Without it there is no arrow. */
		backHref?: string;
		backLabel?: string;
		/** No limit on the width, for a page that is a table. */
		wide?: boolean;
		/** `main` for settings outside `AppShell`, which already has a `main`. */
		as?: 'div' | 'main';
		/** The page's sections, with a `SaveBar` last. */
		children: Snippet;
		class?: string;
	}

	let {
		groups,
		title,
		summary,
		actions,
		list = false,
		listTitle = 'Settings',
		backHref,
		backLabel = 'Back to settings',
		wide = false,
		as = 'div',
		children,
		class: className
	}: Props = $props();

	const heading = $derived(
		title ?? groups.flatMap((group) => group.links).find((link) => link.active)?.label ?? listTitle
	);

	let barHeight = $state(0);
</script>

<!-- One column under `@3xl`, where the page's header is a bar with the way back; from there the rail
     stands beside the page. An app with its own sticky bar sets `--top-bar-height` to its height. -->
<svelte:element this={as} class={cn('@container flex min-h-full min-w-0 flex-col', className)}>
	<div
		class={cn(
			'mx-auto flex w-full min-w-0 flex-1 flex-col',
			'@3xl:grid @3xl:grid-cols-[auto_minmax(0,1fr)] @3xl:grid-rows-[auto_1fr] @3xl:content-start @3xl:gap-x-14',
			'@3xl:pt-[calc(--spacing(9)+var(--spacing-safe-top))] @3xl:pr-[max(--spacing(8),var(--spacing-safe-right))] @3xl:pb-[calc(--spacing(10)+var(--spacing-safe-bottom))] @3xl:pl-[max(--spacing(8),var(--spacing-safe-left))]',
			!wide && 'max-w-[65rem]'
		)}
	>
		{#if list}
			{@render header()}
			{@render rail()}
		{:else}
			{@render rail()}
			{@render header()}
		{/if}
		<!-- What Tab reaches in a section is scrolled clear of a save bar, and on a phone clear of the
		     header's bar too. -->
		<div
			style:--settings-bar-height="{barHeight}px"
			class={cn(
				'[&_section_*]:scroll-mb-[calc(var(--bottom-bar-height,0px)+1rem)]',
				'@max-3xl:**:scroll-mt-[calc(var(--settings-bar-height)+var(--top-bar-height,0px)+0.5rem)]',
				'@container flex min-w-0 flex-1 flex-col gap-9 pt-5 pr-[max(--spacing(4),var(--spacing-safe-right))] pb-[calc(--spacing(8)+var(--spacing-safe-bottom))] pl-[max(--spacing(4),var(--spacing-safe-left))] md:pr-[max(--spacing(8),var(--spacing-safe-right))] md:pl-[max(--spacing(8),var(--spacing-safe-left))]',
				'@3xl:col-start-2 @3xl:row-start-2 @3xl:p-0',
				!wide && '@3xl:max-w-[42.5rem]',
				list ? '@max-3xl:hidden' : '@max-3xl:[--spacing-safe-top:0px]'
			)}
		>
			{#if summary}
				<p class="-mb-1 text-sm wrap-anywhere text-ink-muted @3xl:-mt-7">{summary}</p>
			{/if}
			{@render children()}
		</div>
	</div>
</svelte:element>

{#snippet header()}
	<header
		bind:offsetHeight={barHeight}
		class={cn(
			'flex min-w-0 flex-wrap items-center gap-1 @3xl:col-start-2 @3xl:row-start-1 @3xl:mb-8 @3xl:gap-4',
			!wide && '@3xl:max-w-[42.5rem]',
			list
				? 'pt-[calc(--spacing(5)+var(--spacing-safe-top))] pr-[max(--spacing(4),var(--spacing-safe-right))] pb-5 pl-[max(--spacing(4),var(--spacing-safe-left))] @3xl:p-0'
				: 'border-b border-line bg-canvas pt-[calc(--spacing(1)+var(--spacing-safe-top))] pr-[max(--spacing(4),var(--spacing-safe-right))] pb-1 pl-[max(--spacing(1),var(--spacing-safe-left))] md:pl-[max(--spacing(5),var(--spacing-safe-left))] @max-3xl:sticky @max-3xl:top-[var(--top-bar-height,0px)] @max-3xl:z-20 @3xl:border-0 @3xl:p-0'
		)}
	>
		{#if !list && backHref}
			<a
				href={backHref}
				aria-label={backLabel}
				class="grid size-touch shrink-0 place-items-center rounded-control text-ink hover:bg-surface-hover focus-visible:-outline-offset-2 active:bg-surface-active @3xl:hidden"
			>
				<ArrowLeftIcon size={22} weight="light" />
			</a>
		{/if}
		<h1
			class={cn(
				'flex min-h-touch w-min min-w-0 grow items-center font-semibold wrap-break-word text-ink @3xl:min-h-0 @3xl:text-2xl',
				list ? 'text-2xl' : 'text-lg',
				!list && !backHref && 'pl-3 @3xl:pl-0',
				// Or a word too long for the line would take the title below the arrow.
				!list &&
					backHref &&
					'max-w-[calc(100%-var(--spacing-touch)-var(--spacing))] @3xl:max-w-full'
			)}
		>
			{#if list}
				<span class="min-w-0 @3xl:hidden">{listTitle}</span>
				<span class="hidden min-w-0 @3xl:inline">{heading}</span>
			{:else}
				<span class="min-w-0">{heading}</span>
			{/if}
		</h1>
		{#if actions}
			<div
				class={cn(
					'ml-auto flex max-w-full shrink-0 flex-wrap items-center justify-end gap-3 [&>.w-full]:w-auto',
					list && '@max-3xl:hidden'
				)}
			>
				{@render actions()}
			</div>
		{/if}
	</header>
{/snippet}

{#snippet rail()}
	<div
		class={cn(
			'min-w-0 @3xl:col-start-1 @3xl:row-span-2 @3xl:row-start-1 @3xl:w-52',
			list ? 'pb-8 @3xl:pb-0' : '@max-3xl:hidden'
		)}
	>
		<!-- The padding and its negative margin keep the links' focus rings from being clipped. -->
		<div
			class="@3xl:sticky @3xl:top-[calc(--spacing(9)+var(--top-bar-height,0px))] @3xl:-m-1 @3xl:max-h-[calc(100dvh-var(--top-bar-height,0px)-(--spacing(18)))] @3xl:overflow-y-auto @3xl:p-1"
		>
			<SettingsNav {groups} label={listTitle} />
		</div>
	</div>
{/snippet}
