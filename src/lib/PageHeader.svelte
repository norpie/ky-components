<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import Disclosure from './Disclosure.svelte';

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
		<!-- As high as a button beside it, so that the title and the button's label line up. -->
		<div class={cn('flex min-w-0 items-center gap-3', actions && 'min-h-9 touch:min-h-touch')}>
			{#if leading}{@render leading()}{/if}
			<h1 class="min-w-0 text-2xl font-semibold wrap-anywhere text-ink">{title}</h1>
		</div>
		{#if summary}
			<p class="mt-1 text-sm wrap-anywhere text-ink-muted">{summary}</p>
		{/if}
		{#if about}
			<Disclosure summary={aboutLabel} class="mt-2">
				<div class="max-w-3xl text-sm text-ink-muted">
					{@render about()}
				</div>
			</Disclosure>
		{/if}
	</div>
	{#if actions}
		<div class="flex max-w-full shrink-0 flex-wrap items-center gap-3 [&>.w-full]:w-auto">
			{@render actions()}
		</div>
	{/if}
</header>
