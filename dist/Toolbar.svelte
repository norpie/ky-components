<script lang="ts">
	import FunnelSimpleIcon from 'phosphor-svelte/lib/FunnelSimpleIcon';
	import type { Snippet } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import Button from './Button.svelte';
	import { cn } from './cn.js';
	import SearchField from './SearchField.svelte';
	import Sheet from './Sheet.svelte';

	interface Props {
		/** What is typed in the search field. */
		search?: string;
		/**
		 * The search field's accessible name, such as "Search items", and its placeholder unless
		 * `searchPlaceholder` is set. Without it there is no search field.
		 */
		searchLabel?: string;
		/**
		 * Shown in the empty search field. By default `searchLabel`; give a short one where the name
		 * doesn't fit a phone.
		 */
		searchPlaceholder?: string;
		/**
		 * After the search field. Under `md` they are in a sheet that a button opens. Bind their
		 * values, since they are drawn anew each time it opens. A `Select` whose value is `''` is drawn
		 * as not filtering.
		 */
		filters?: Snippet;
		/** At the right: a period, a sort order. Under `md` it is in the sheet, after the filters. */
		order?: Snippet;
		/** How many filters are set, shown on the button under `md`. */
		filterCount?: number;
		/** The button's label under `md`, and the sheet's title. */
		filterLabel?: string;
		/**
		 * How many there are, such as "214 items". It is announced when it changes. A string is also
		 * shown in the sheet.
		 */
		count?: string | Snippet;
		/** Of the button at the sheet's foot, which closes it. */
		doneLabel?: string;
		/** Of the sheet's close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
		/** Whether Back closes the sheet. */
		history?: boolean;
		class?: string;
	}

	let {
		search = $bindable(),
		searchLabel,
		searchPlaceholder,
		filters,
		order,
		filterCount = 0,
		filterLabel = 'Filter',
		count,
		doneLabel = 'Done',
		closeLabel,
		history = true,
		class: className
	}: Props = $props();

	const narrow = new MediaQuery('(max-width: 47.99rem)');
	const folding = $derived(!!filters || !!order);

	let opened = $state(false);
	const open = $derived(opened && narrow.current);

	// So that a window made narrow again doesn't open the sheet by itself.
	$effect(() => {
		if (!narrow.current) opened = false;
	});

	// A select that filters stands out from one that is left alone.
	const marked =
		'[&_button[role=combobox]:not([data-placeholder])]:border-ink-muted [&_button[role=combobox][data-placeholder]]:text-ink-muted [&_span:has(>button[role=combobox]:not([data-placeholder]))]:border-ink-muted';
</script>

<div class={cn('flex min-w-0 flex-col gap-3', className)}>
	{#if searchLabel || folding}
		<div
			role={searchLabel ? 'search' : undefined}
			class={cn('flex min-w-0 flex-wrap items-center gap-2', marked)}
		>
			{#if searchLabel}
				<SearchField
					label={searchLabel}
					placeholder={searchPlaceholder ?? searchLabel}
					bind:value={() => search ?? '', (next) => (search = next)}
					class="min-w-32 flex-1 md:max-w-70 md:min-w-44"
				/>
			{/if}
			{#if folding}
				<Button
					class="gap-2 md:hidden"
					aria-haspopup="dialog"
					aria-expanded={open}
					onclick={() => (opened = true)}
				>
					<FunnelSimpleIcon size={20} weight="light" aria-hidden="true" />
					{filterCount > 0 ? `${filterLabel} (${filterCount})` : filterLabel}
				</Button>
				<!-- Never in the page and in the sheet at once, or an id in them would be there twice. The
				     server draws them here, hidden on a phone. -->
				{#if !narrow.current}
					<div class="hidden md:contents">
						{@render filters?.()}
						{#if order}
							<div class="ml-auto flex min-w-0 flex-wrap gap-2">{@render order()}</div>
						{/if}
					</div>
				{/if}
			{/if}
		</div>
	{/if}
	<!-- Always there once there is a count, so that a change to it is announced. -->
	{#if count !== undefined}
		<p role="status" class="text-sm wrap-anywhere text-ink-muted tabular-nums">
			{#if typeof count === 'string'}{count}{:else}{@render count()}{/if}
		</p>
	{/if}
</div>

{#if folding}
	<Sheet
		bind:open={() => open, (next) => (opened = next)}
		title={filterLabel}
		description={typeof count === 'string' ? count : undefined}
		{history}
		{closeLabel}
		class={cn(
			'flex flex-col gap-3 *:min-h-touch *:w-full',
			// A segmented control's buttons take a second row before a word breaks. Each draws the
			// lines above and left of it, and the control clips those on its own edge, which the focus
			// ring stays inside of.
			'[&_[role=group]]:flex [&_[role=group]]:flex-wrap [&_[role=group]>button]:max-w-[calc(100%+1px)] [&_[role=group]>button]:flex-1 [&_[role=group]>button]:wrap-break-word',
			'[&_[role=group]>button]:-mt-px [&_[role=group]>button]:-ml-px [&_[role=group]>button]:min-h-[calc(var(--spacing-touch)+1px)] [&_[role=group]>button]:border-t [&_[role=group]>button]:border-l [&_[role=group]>button]:focus-visible:-outline-offset-3',
			marked
		)}
	>
		{@render filters?.()}
		{@render order?.()}
		{#snippet footer()}
			<Button variant="primary" class="w-full" onclick={() => (opened = false)}>{doneLabel}</Button>
		{/snippet}
	</Sheet>
{/if}
