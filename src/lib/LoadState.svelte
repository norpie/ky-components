<script lang="ts">
	import type { Snippet } from 'svelte';
	import Button from './Button.svelte';
	import { cn } from './cn.js';
	import EmptyState from './EmptyState.svelte';
	import Skeleton from './Skeleton.svelte';
	import type { LoadPhase } from './types.js';

	type Message = 'failed' | 'missing' | 'forbidden' | 'signed-out' | 'limited';

	interface Props {
		/** Where the host's fetch stands. The host does the fetching. */
		state: LoadPhase;
		/**
		 * The content, drawn when `ready` and, with `refreshing`, while loading again. Without it those two
		 * draw nothing, for a page that only shows a message state.
		 */
		children?: Snippet;
		/** With `state="loading"`, keep showing `children` (marked busy) instead of the placeholder. */
		refreshing?: boolean;
		/** The placeholder for a first load. Defaults to three lines of text. */
		loading?: Snippet;
		/** Shows a Try again button under the `failed` and `limited` messages. */
		onretry?: () => void;
		/** The action under the `signed-out` message, such as a link to the sign-in page. */
		signIn?: Snippet;
		/** Replaces the default heading of a message state. */
		titles?: Partial<Record<Message, string>>;
		/** Replaces the default sentence of a message state. */
		texts?: Partial<Record<Message, string | Snippet>>;
		/** The heading level of the message states' title. */
		as?: 'h2' | 'h3' | 'h4';
		class?: string;
	}

	let {
		state,
		children,
		refreshing = false,
		loading,
		onretry,
		signIn,
		titles,
		texts,
		as,
		class: className
	}: Props = $props();

	const defaultTitles: Record<Message, string> = {
		failed: 'Could not load this',
		missing: 'Not found',
		forbidden: 'Not permitted',
		'signed-out': 'Sign in to see this',
		limited: 'Too many requests'
	};
	const defaultTexts: Record<Message, string> = {
		failed: 'Something went wrong while loading. Try again in a moment.',
		missing: 'Nothing exists at this address.',
		forbidden: 'This account may not open this page.',
		'signed-out': 'Sign in to open this page.',
		limited: 'Try again in a moment.'
	};
</script>

{#snippet sentence(text: string | Snippet)}
	{#if typeof text === 'string'}{text}{:else}{@render text()}{/if}
{/snippet}

{#snippet action()}
	{#if (state === 'failed' || state === 'limited') && onretry}
		<Button onclick={onretry}>Try again</Button>
	{:else if state === 'signed-out' && signIn}
		{@render signIn()}
	{/if}
{/snippet}

{#if state === 'ready' || (state === 'loading' && refreshing)}
	{#if children}
		<div class={cn('min-w-0', className)} aria-busy={state === 'loading'}>
			{@render children()}
		</div>
	{/if}
{:else if state === 'loading'}
	<div class={cn('min-w-0', className)} aria-busy="true">
		<span class="sr-only" role="status">Loading</span>
		{#if loading}
			{@render loading()}
		{:else}
			<div class="flex max-w-prose flex-col gap-3 p-6">
				<Skeleton class="w-full" />
				<Skeleton class="w-11/12" />
				<Skeleton class="w-2/3" />
			</div>
		{/if}
	</div>
{:else}
	<EmptyState
		class={className}
		title={titles?.[state] ?? defaultTitles[state]}
		{as}
		action={((state === 'failed' || state === 'limited') && onretry) ||
		(state === 'signed-out' && signIn)
			? action
			: undefined}
	>
		{@render sentence(texts?.[state] ?? defaultTexts[state])}
	</EmptyState>
{/if}
