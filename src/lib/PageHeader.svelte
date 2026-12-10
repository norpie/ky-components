<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		/** On a detail page, the entity's name: its kind is in the breadcrumb. */
		title: string;
		/** One sentence under the title. */
		summary?: string;
		/** Before the title, for the entity's own icon. */
		leading?: Snippet;
		/** At the right: a period picker, buttons. */
		actions?: Snippet;
		/** An explanation longer than a line, in a disclosure under the summary. */
		about?: Snippet;
		/** The disclosure's label. */
		aboutLabel?: string;
		class?: string;
	}

	let {
		title,
		summary,
		leading,
		actions,
		about,
		aboutLabel = 'About these figures',
		class: className
	}: Props = $props();
</script>

<header class={cn('flex flex-wrap items-start justify-between gap-4', className)}>
	<div class="min-w-0">
		<div class="flex min-w-0 items-center gap-3">
			{#if leading}{@render leading()}{/if}
			<h1 class="min-w-0 text-2xl font-semibold wrap-anywhere text-ink">{title}</h1>
		</div>
		{#if summary}
			<p class="mt-1 text-sm wrap-anywhere text-ink-muted">{summary}</p>
		{/if}
		{#if about}
			<details class="group mt-2">
				<summary
					class="flex w-fit cursor-pointer list-none items-center gap-1 rounded-control text-2xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple [&::-webkit-details-marker]:hidden"
				>
					<svg
						viewBox="0 0 12 12"
						class="size-2.5 shrink-0 stroke-current transition-transform group-open:rotate-90"
						fill="none"
						stroke-width="1.4"
						aria-hidden="true"
					>
						<path d="M4.5 3 7.5 6 4.5 9" />
					</svg>
					{aboutLabel}
				</summary>
				<div class="mt-2 max-w-3xl text-sm text-ink-muted">
					{@render about()}
				</div>
			</details>
		{/if}
	</div>
	{#if actions}
		<div class="flex shrink-0 items-center gap-3">
			{@render actions()}
		</div>
	{/if}
</header>
