<script module lang="ts">
	// Counted and shared, because two placeholders may be leaving one parent at once.
	const positioned = new WeakMap<HTMLElement, { count: number; inline: string }>();

	/**
	 * Makes `parent` the containing block of what is positioned in it, if it isn't, so that a
	 * placeholder taken out of the flow is still clipped and scrolled with it. Returns the undo.
	 */
	function contain(parent: HTMLElement): () => void {
		let entry = positioned.get(parent);
		if (!entry) {
			if (getComputedStyle(parent).position !== 'static') return () => {};
			entry = { count: 0, inline: parent.style.position };
			positioned.set(parent, entry);
			parent.style.position = 'relative';
		}
		const held = entry;
		held.count++;
		return () => {
			if (--held.count > 0) return;
			positioned.delete(parent);
			parent.style.position = held.inline;
		};
	}

	/** Lets a script focus `node`, with no ring, until the focus leaves it. */
	function focusableForNow(node: HTMLElement) {
		if (node.hasAttribute('tabindex')) return;
		node.setAttribute('tabindex', '-1');
		// So that a press in it is not taken for one on a control.
		node.dataset.focusForNow = '';
		node.style.outline = 'none';
		const left = (event: FocusEvent) => {
			// A window losing the focus reports `focusout` too, and leaves the element active.
			if (event.target !== node || node.ownerDocument.activeElement === node) return;
			node.removeEventListener('focusout', left);
			node.removeAttribute('tabindex');
			delete node.dataset.focusForNow;
			node.style.outline = '';
		};
		node.addEventListener('focusout', left);
	}
</script>

<script lang="ts" generics="T = unknown">
	import { untrack, type Snippet } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import type { TransitionConfig } from 'svelte/transition';
	import Button from './Button.svelte';
	import { cn } from './cn.js';
	import EmptyState from './EmptyState.svelte';
	import type { Loaded } from './load.svelte.js';
	import Skeleton from './Skeleton.svelte';
	import type { LoadPhase } from './types.js';

	type Message = 'failed' | 'missing' | 'forbidden' | 'signed-out' | 'limited';

	// A type, not an interface: a generic component's declaration can't name a local interface.
	type Props = {
		/** Where the host's fetch stands, for a host that does its own. Without `loaded`. */
		state?: LoadPhase;
		/** What `load` returned, in place of `state`. */
		loaded?: Loaded<T>;
		/**
		 * The content, drawn when `ready`, and while loading again with `loaded` data or `refreshing`. It
		 * is given `loaded.data`. Without it those draw nothing, for a page that only shows a message.
		 */
		children?: Snippet<[T]>;
		/** With `state="loading"`, keep showing `children` (marked busy) instead of the placeholder. */
		refreshing?: boolean;
		/** The placeholder for a first load. Defaults to three lines of text. */
		loading?: Snippet;
		/** Says that the data of `loaded` has nothing to show. */
		isEmpty?: (data: T) => boolean;
		/** The heading where `isEmpty`. */
		emptyTitle?: string;
		/** The sentence where `isEmpty`. */
		emptyText?: string;
		/** Replaces what is drawn where `isEmpty`. */
		empty?: Snippet;
		/**
		 * Shows a Try again button under the `failed` and `limited` messages. Defaults to
		 * `loaded.reload`. After it was pressed the focus follows what is drawn in the message's place,
		 * unless the reader moves it.
		 */
		onretry?: () => void;
		/** The action under the `signed-out` message, such as a link to the sign-in page. */
		signIn?: Snippet;
		/** Replaces the default heading of a message state. */
		titles?: Partial<Record<Message, string>>;
		/** Replaces `loaded.failure` or the default sentence of a message state. */
		texts?: Partial<Record<Message, string | Snippet>>;
		/** The heading level of the message states' title. */
		as?: 'h2' | 'h3' | 'h4';
		class?: string;
	};

	// A local named `state` would turn `$state` into a store's value.
	let {
		state: given,
		loaded,
		children,
		refreshing = false,
		loading,
		isEmpty,
		emptyTitle = 'Nothing here yet',
		emptyText,
		empty,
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

	const phase = $derived(loaded ? loaded.phase : (given ?? 'loading'));
	const drawn = $derived(
		phase === 'ready' || (phase === 'loading' && (loaded ? loaded.data !== null : refreshing))
	);
	const shown = $derived.by(() => {
		if (!drawn) return phase === 'loading' ? 'placeholder' : 'message';
		if (loaded && loaded.data !== null && isEmpty?.(loaded.data)) return 'empty';
		return children ? 'content' : 'nothing';
	});
	const retry = $derived(onretry ?? (loaded ? () => void loaded.reload() : undefined));
	const retryable = $derived((phase === 'failed' || phase === 'limited') && retry !== undefined);

	// Try again goes away with its message, and the focus would fall to the body. From its press to
	// the load's outcome the focus is held on what is drawn in the message's place.
	let drawnPart = $state.raw<{ kind: typeof shown; node: HTMLElement }>();
	let holding: AbortController | undefined;
	/** Where the hold last had the focus. */
	let held: HTMLElement | undefined;
	/** Whether the button showed its ring, for the next one: a script's focus may draw it anyway. */
	let ringed = false;

	const draws = (kind: typeof shown) => (node: HTMLElement) => {
		drawnPart = { kind, node };
	};
	const drawsContent = draws('content');
	const drawsEmpty = draws('empty');
	const drawsPlaceholder = draws('placeholder');
	const drawsMessage = draws('message');

	function letGo() {
		holding?.abort();
		holding = undefined;
		held = undefined;
	}

	function retried(event: MouseEvent) {
		letGo();
		const button = event.currentTarget as HTMLElement;
		const page = button.ownerDocument;
		// Not every browser focuses a button that is clicked.
		if (page.activeElement === button || page.activeElement === page.body) {
			holding = new AbortController();
			held = button;
			ringed = event.detail === 0 || button.matches(':focus-visible');
			const options = { capture: true, signal: holding.signal };
			// The reader moving the focus, or away from it, ends the hold.
			page.addEventListener('focusin', (e) => e.target !== held && letGo(), options);
			page.addEventListener(
				'pointerdown',
				(e) => !held?.contains(e.target as Node) && letGo(),
				options
			);
			page.addEventListener('keydown', (e) => e.key === 'Tab' && letGo(), options);
		}
		retry?.();
	}

	function follow() {
		if (!holding) return;
		if (shown === 'nothing') {
			if (phase !== 'loading') letGo();
			return;
		}
		// The part that is leaving is still the noted one until the new one is in.
		if (drawnPart?.kind !== shown || !drawnPart.node.isConnected) return;
		const { node } = drawnPart;
		const active = node.ownerDocument.activeElement;
		if (active && active !== node.ownerDocument.body && active !== held) return letGo();
		const button =
			shown === 'message' && retryable
				? node.querySelector<HTMLElement>(':scope > div:last-child > button')
				: null;
		const target = button ?? node;
		if (target !== active) {
			held = target;
			if (target === node) focusableForNow(node);
			// `focusVisible` is newer than TypeScript's DOM types.
			target.focus({ preventScroll: true, focusVisible: ringed } as FocusOptions);
		}
		if (phase !== 'loading') letGo();
	}

	$effect(() => {
		void [shown, phase, retryable, drawnPart];
		untrack(follow);
	});
	$effect(() => letGo);

	const FADE = 240;
	/** The height of the placeholder that the content is taking over from. */
	let replaced: number | undefined;

	let uncontain: (() => void) | undefined;

	function release() {
		uncontain?.();
		uncontain = undefined;
	}

	// The placeholder's own end, after its `out:` or with the component.
	const released = () => release;

	// The placeholder leaves the flow and fades over the content that takes its place. This returns
	// a function because Svelte calls `leave` itself only once, even when the placeholder comes back
	// and leaves a second time.
	function leave(node: HTMLElement) {
		return (): TransitionConfig => {
			if (shown !== 'content') return { duration: 0 };
			const at = node.getBoundingClientRect();
			replaced = at.height;
			release();
			if (node.parentElement) uncontain = contain(node.parentElement);
			Object.assign(node.style, {
				// Or `base.css`, which under reduced motion gives everything a 0.01ms transition, leaves
				// the old `top` in place for a frame.
				transition: 'none',
				position: 'absolute',
				top: '0',
				left: '0',
				width: `${at.width}px`,
				margin: '0',
				pointerEvents: 'none'
			});
			// Measured rather than read from `offsetTop`, whose parent is not always the containing block.
			const moved = node.getBoundingClientRect();
			node.style.top = `${at.top - moved.top}px`;
			node.style.left = `${at.left - moved.left}px`;
			return { duration: FADE, css: (t) => `opacity: ${t}` };
		};
	}

	// Svelte brings a leaving placeholder back when loading starts again before it is gone.
	function restore(node: HTMLElement): TransitionConfig {
		node.removeAttribute('style');
		release();
		return { duration: 0 };
	}

	// Returns a function so that it runs after `leave` has measured the placeholder.
	function enter(node: HTMLElement) {
		return (): TransitionConfig => {
			const from = replaced;
			replaced = undefined;
			if (from === undefined) return { duration: 0 };
			if (prefersReducedMotion.current) return { duration: FADE, css: (t) => `opacity: ${t}` };
			const to = node.offsetHeight;
			// A grid would spread its rows over a height that is not its own.
			const rows = getComputedStyle(node).alignContent === 'normal' ? 'align-content: start;' : '';
			return {
				duration: FADE,
				easing: cubicOut,
				css: (t) => `opacity: ${t}; height: ${from + (to - from) * t}px; overflow-y: clip; ${rows}`
			};
		};
	}
</script>

{#snippet sentence(text: string | Snippet)}
	{#if typeof text === 'string'}{text}{:else}{@render text()}{/if}
{/snippet}

{#snippet action()}
	{#if retryable}
		<!-- A held Enter would press each new Try again that the focus comes to. -->
		<Button onclick={retried} onkeydown={(e: KeyboardEvent) => e.repeat && e.preventDefault()}>
			Try again
		</Button>
	{:else if phase === 'signed-out' && signIn}
		{@render signIn()}
	{/if}
{/snippet}

{#snippet nothing()}{emptyText}{/snippet}

<!-- The content's `in:` is local, so no `if` may come between its element and this chain. -->
{#if shown === 'content'}
	<div
		class={cn('min-w-0', className)}
		aria-busy={phase === 'loading'}
		in:enter
		{@attach drawsContent}
	>
		{@render children?.(loaded?.data as T)}
	</div>
{:else if shown === 'empty'}
	{#if empty}
		<div class={cn('min-w-0', className)} aria-busy={phase === 'loading'} {@attach drawsEmpty}>
			{@render empty()}
		</div>
	{:else}
		<EmptyState
			class={className}
			title={emptyTitle}
			{as}
			aria-busy={phase === 'loading'}
			children={emptyText ? nothing : undefined}
			{@attach drawsEmpty}
		/>
	{/if}
{:else if shown === 'placeholder'}
	<div
		class={cn('min-w-0', className)}
		aria-busy="true"
		in:restore
		out:leave
		{@attach released}
		{@attach drawsPlaceholder}
	>
		<!-- Placed at the top: at its own place it lengthens the page of an app that scrolls inside. -->
		<span class="sr-only top-0 left-0" role="status">Loading</span>
		{#if loading}
			{@render loading()}
		{:else}
			<div class="flex max-w-prose flex-col gap-3 py-6">
				<Skeleton class="w-full" />
				<Skeleton class="w-11/12" />
				<Skeleton class="w-2/3" />
			</div>
		{/if}
	</div>
{:else if shown === 'message'}
	{@const message = phase as Message}
	<EmptyState
		class={className}
		title={titles?.[message] ?? defaultTitles[message]}
		{as}
		action={retryable || (message === 'signed-out' && signIn) ? action : undefined}
		{@attach drawsMessage}
	>
		{@render sentence(texts?.[message] ?? loaded?.failure ?? defaultTexts[message])}
	</EmptyState>
{/if}
