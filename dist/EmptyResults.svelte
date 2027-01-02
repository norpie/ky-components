<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import Button from './Button.svelte';
	import EmptyState from './EmptyState.svelte';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
		/** What was looked for, in the plural: "items". */
		what: string;
		/** The text searched for. Without one the title speaks of the filters. */
		query?: string;
		/** What narrows the search: "Only items in stock are searched." */
		narrowed?: string;
		/** Shows a button that clears the search, when there is a `query`. */
		onclearquery?: () => void;
		/** Shows a button that clears the filters. */
		onclearfilters?: () => void;
		clearQueryLabel?: string;
		clearFiltersLabel?: string;
		/** The title's heading level. */
		as?: 'h2' | 'h3' | 'h4';
	}

	let {
		what,
		query,
		narrowed,
		onclearquery,
		onclearfilters,
		clearQueryLabel = 'Clear search',
		clearFiltersLabel = 'Clear filters',
		as,
		...rest
	}: Props = $props();

	const searched = $derived(query?.trim());
	const title = $derived(
		searched ? `No ${what} match “${searched}”` : `No ${what} match those filters`
	);
	const clearsQuery = $derived(searched ? onclearquery : undefined);
</script>

{#snippet sentence()}{narrowed}{/snippet}

{#snippet buttons()}
	{#if clearsQuery}
		<Button onclick={() => clearsQuery()}>{clearQueryLabel}</Button>
	{/if}
	{#if onclearfilters}
		<Button variant={clearsQuery ? 'ghost' : 'secondary'} onclick={() => onclearfilters()}>
			{clearFiltersLabel}
		</Button>
	{/if}
{/snippet}

<EmptyState
	{...rest}
	{title}
	{as}
	children={narrowed ? sentence : undefined}
	action={clearsQuery || onclearfilters ? buttons : undefined}
/>
