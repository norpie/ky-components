<script lang="ts">
	import WarningCircleIcon from 'phosphor-svelte/lib/WarningCircleIcon';
	import { untrack, type Snippet } from 'svelte';
	import { fade } from 'svelte/transition';
	import { trackBottomBar, watchDrawn } from './bottomBar.js';
	import Button from './Button.svelte';
	import { cn } from './cn.js';

	interface Props {
		/** Whether something has changed since it was saved, such as a draft's `dirty`. */
		dirty: boolean;
		/**
		 * Say which section has changed: "Unsaved changes to your profile". It is announced when the bar
		 * appears, and again when it changes, once it has stayed the same for a second.
		 */
		text?: string;
		/** In place of `text` on a phone. */
		shortText?: string;
		/** The save is running: Save shows a spinner and Discard is disabled. */
		busy?: boolean;
		/**
		 * Save can't be pressed, and Enter in `form` doesn't submit either, as while a value isn't
		 * valid. Discard still works. Say why beside the field, such as with `Field`'s `error`, or in
		 * `text`, and not through `error` here, which is for a save that failed. Enter is blocked only
		 * while the bar shows, so the form's `onsubmit` should check the values too.
		 */
		disabled?: boolean;
		/** Further buttons, drawn before Discard, such as an Undo. The app disables them while busy. */
		actions?: Snippet;
		/** Announced while busy. */
		busyText?: string;
		/**
		 * Why the last save failed. It takes the text's place, Save becomes `retryLabel`, and the bar
		 * stays while it is set.
		 */
		error?: string | null;
		/** Called by Save, unless `form` is set. */
		onsave?: () => void;
		/** Put the fields back and clear `error`, or a failed save's bar stays. */
		ondiscard: () => void;
		/** The id of a form that Save submits, in place of calling `onsave`. */
		form?: string;
		saveLabel?: string;
		/** Save's label while there is an `error`. */
		retryLabel?: string;
		discardLabel?: string;
		/** Announced after a save that succeeded. */
		savedText?: string;
		/** On the element around the bar. */
		class?: string;
	}

	let {
		dirty,
		text = 'Unsaved changes',
		shortText = 'Unsaved changes',
		busy = false,
		disabled,
		actions,
		busyText = 'Saving…',
		error,
		onsave,
		ondiscard,
		form,
		saveLabel = 'Save',
		retryLabel = 'Try again',
		discardLabel = 'Discard',
		savedText = 'Saved',
		class: className
	}: Props = $props();

	const shown = $derived(dirty || busy || !!error);

	/** How long a changed `text` has to stand, so that typing doesn't read out each one. */
	const SETTLED = 1000;

	let announced = $state('');
	let heard = '';
	let wasShown = false;
	let wasBusy = false;

	$effect(() => {
		const saved = wasBusy && !busy && !dirty && !error;
		if (saved) announced = untrack(() => savedText);
		else if (shown && !wasShown) announced = heard = untrack(() => text);
		else if (!shown && wasShown) announced = '';
		wasShown = shown;
		wasBusy = busy;
	});

	$effect(() => {
		if (!shown || busy || error || text === heard) return;
		const next = text;
		const timer = setTimeout(() => (announced = heard = next), SETTLED);
		return () => clearTimeout(timer);
	});

	let bar = $state<HTMLElement>();
	let height = $state(0);
	let drawn = $state(true);
	const watch = (element: HTMLElement) => watchDrawn(element, (now) => (drawn = now));
	let cameFrom: HTMLElement | undefined;

	function remember(event: FocusEvent) {
		const from = event.relatedTarget;
		if (from instanceof HTMLElement && !bar?.contains(from)) cameFrom = from;
	}

	// Before the DOM changes, while the focus is still in the bar. Only for a keyboard, since focusing
	// a field again after a tap would open a phone's keyboard.
	$effect.pre(() => {
		if (shown) return;
		const active = document.activeElement;
		if (bar?.contains(active) && active?.matches(':focus-visible')) {
			cameFrom?.focus({ preventScroll: true });
		}
	});
</script>

<!--
@component
The bar that appears once a group of fields has changed, with Save and Discard. Put it last in the
page's column, outside narrower sections, or on a desktop it scrolls away with its section.

On a phone it is fixed to the window's bottom edge. In Chrome before 129, Firefox before 133 and
Safari 18.3 and earlier, a container such as `Page` holds it, so it shows at the end of the page.
-->

{#snippet buttons()}
	<Button variant="ghost" disabled={busy} onclick={ondiscard}>{discardLabel}</Button>
	<Button
		variant="primary"
		type={form ? 'submit' : 'button'}
		{form}
		{busy}
		{busyText}
		{disabled}
		onclick={form ? undefined : onsave}
	>
		{error ? retryLabel : saveLabel}
	</Button>
{/snippet}

<span role="status" class="sr-only top-0 left-0">{announced}</span>
{#if shown}
	<!-- On a phone the bar is docked to the window, and this keeps its height in the page so that
	     the page's end can be scrolled clear of it. -->
	<div
		class={cn('shrink-0 max-md:h-(--save-bar-height) md:sticky md:bottom-5 md:z-10', className)}
		style:--save-bar-height="{height}px"
	>
		<div
			bind:this={bar}
			bind:offsetHeight={height}
			{@attach trackBottomBar}
			{@attach watch}
			role="region"
			data-save-bar={height && drawn ? '' : undefined}
			aria-label={shortText}
			onfocusin={remember}
			out:fade={{ duration: 120 }}
			class="flex flex-wrap items-center gap-2 border-line-strong bg-surface-raised transition-[opacity,translate] duration-base ease-enter max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-10 max-md:border-t max-md:pt-3 max-md:pr-[max(--spacing(4),var(--spacing-safe-right))] max-md:pb-[calc(--spacing(3)+var(--spacing-safe-bottom))] max-md:pl-[max(--spacing(4),var(--spacing-safe-left))] md:rounded-panel md:border md:py-2.5 md:pr-2.5 md:pl-4 md:shadow-panel starting:translate-y-3 starting:opacity-0"
		>
			{#if error}
				<p
					role="alert"
					class={cn(
						'flex min-w-0 flex-1 gap-1.5 text-sm wrap-anywhere text-red max-md:basis-full',
						actions && 'basis-40'
					)}
				>
					<span class="mt-0.5 shrink-0" aria-hidden="true">
						<WarningCircleIcon size="1.25em" weight="light" />
					</span>
					<span class="min-w-0">{error}</span>
				</p>
			{:else}
				<!-- With more buttons, these go under the text before it is squeezed into a column. -->
				<p class={cn('min-w-0 flex-1 text-sm wrap-anywhere text-ink', actions && 'basis-40')}>
					<span class="max-md:hidden">{text}</span>
					<span class="md:hidden">{shortText}</span>
				</p>
			{/if}
			<div
				class={cn(
					'ml-auto flex shrink-0 items-center gap-2',
					actions && 'min-w-0 shrink flex-wrap justify-end'
				)}
			>
				{#if actions}
					{@render actions()}
					<!-- Discard and Save go to a second line together. -->
					<div class="flex items-center gap-2">{@render buttons()}</div>
				{:else}
					{@render buttons()}
				{/if}
			</div>
		</div>
	</div>
{/if}
