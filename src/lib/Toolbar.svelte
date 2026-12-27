<script lang="ts">
	import FunnelSimpleIcon from 'phosphor-svelte/lib/FunnelSimpleIcon';
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';
	import type { Snippet } from 'svelte';
	import Button from './Button.svelte';
	import { cn } from './cn.js';
	import Input from './Input.svelte';

	interface Props {
		/** What is typed in the search field. */
		search?: string;
		/**
		 * The search field's accessible name and placeholder, such as "Search items". Without it
		 * there is no search field.
		 */
		searchLabel?: string;
		/**
		 * After the search field. Under `md` they open below the row, stacked, from a button. A
		 * `Select` whose value is `''` is drawn as not filtering.
		 */
		filters?: Snippet;
		/** At the right: a period, a sort order. Under `md` it opens with the filters. */
		order?: Snippet;
		/** How many filters are set, shown on the button under `md`. */
		filterCount?: number;
		/** The button's label under `md`. */
		filterLabel?: string;
		/** How many there are, such as "214 items". It is announced when it changes. */
		count?: string | Snippet;
		class?: string;
	}

	let {
		search = $bindable(),
		searchLabel,
		filters,
		order,
		filterCount = 0,
		filterLabel = 'Filter',
		count,
		class: className
	}: Props = $props();

	const panelId = $props.id();
	let open = $state(false);

	const folding = $derived(!!filters || !!order);
</script>

<div class={cn('flex min-w-0 flex-col gap-3', className)}>
	{#if searchLabel || folding}
		<div
			role={searchLabel ? 'search' : undefined}
			class={cn(
				'flex min-w-0 flex-wrap items-center gap-2',
				// A select that filters stands out from one that is left alone.
				'[&_button[role=combobox]:not([data-placeholder])]:border-ink-muted [&_button[role=combobox][data-placeholder]]:text-ink-muted [&_span:has(>button[role=combobox]:not([data-placeholder]))]:border-ink-muted'
			)}
		>
			{#if searchLabel}
				<div class="relative max-w-full min-w-32 flex-1 md:max-w-70 md:min-w-44">
					<MagnifyingGlassIcon
						size={18}
						weight="light"
						aria-hidden="true"
						class="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-ink-muted"
					/>
					<Input
						type="search"
						bind:value={search}
						aria-label={searchLabel}
						placeholder={searchLabel}
						class="pl-9 touch:min-h-touch touch:text-base"
					/>
				</div>
			{/if}
			{#if folding}
				<Button
					class="gap-2 md:hidden touch:min-h-touch"
					aria-expanded={open}
					aria-controls={panelId}
					onclick={() => (open = !open)}
				>
					<FunnelSimpleIcon size={20} weight="light" aria-hidden="true" />
					{filterCount > 0 ? `${filterLabel} (${filterCount})` : filterLabel}
				</Button>
				<!-- Drawn once, so that a filter keeps its state when the window is resized. From `md`
				     the box is gone and what is in it stands in the row. -->
				<div
					id={panelId}
					class={cn(
						open ? 'flex w-full min-w-0 flex-col gap-2' : 'hidden',
						'max-md:*:min-h-touch max-md:*:w-full max-md:[&_[role=group]]:flex max-md:[&_[role=group]>button]:min-h-10 max-md:[&_[role=group]>button]:min-w-0 max-md:[&_[role=group]>button]:flex-1 max-md:[&_[role=group]>button]:wrap-anywhere',
						'md:contents'
					)}
				>
					{@render filters?.()}
					{#if order}
						<div class="flex min-w-0 flex-col gap-2 md:ml-auto md:flex-row md:flex-wrap">
							{@render order()}
						</div>
					{/if}
				</div>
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
