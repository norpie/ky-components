<script lang="ts">
	import CheckCircleIcon from 'phosphor-svelte/lib/CheckCircleIcon';
	import InfoIcon from 'phosphor-svelte/lib/InfoIcon';
	import WarningCircleIcon from 'phosphor-svelte/lib/WarningCircleIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import { fade, fly } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import { cn } from './cn.js';
	import { iconButtonClass } from './iconButton.js';
	import { motion } from './motion.svelte.js';
	import TextAction from './TextAction.svelte';
	import { pauseToast, resumeToast, toast, toasts, type ToastItem } from './toast.svelte.js';

	/**
	 * Where toasts from `toast.success`, `toast.info` and `toast.error` appear. Mount it once, near
	 * the root. Errors go in an alert region and stay until dismissed; successes and infos go in a
	 * status region and time out.
	 */
	interface Props {
		/** Accessible name of the region. */
		label?: string;
		/** Accessible name of each toast's close button. */
		dismissLabel?: string;
		class?: string;
	}

	let { label = 'Notifications', dismissLabel = 'Dismiss', class: className }: Props = $props();

	let errors = $derived(toasts().filter((item) => item.kind === 'error'));
	let passing = $derived(toasts().filter((item) => item.kind !== 'error'));

	let scroller: HTMLElement;
	let atEnd = true;

	// New toasts join at the bottom. Somebody who scrolled up to read an earlier one stays there.
	$effect(() => {
		if (toasts().length > 0 && atEnd) scroller.scrollTop = scroller.scrollHeight;
	});

	let cameFrom: HTMLElement | null = null;

	// Dismissing by keyboard moves the focus to the next toast's close button, or after the last one back to where it was
	// before. A pointer's click reports a `detail` of 1 or more, and leaves the focus alone: on the next
	// toast it would hold up that toast's countdown.
	function dismiss(event: MouseEvent & { currentTarget: HTMLElement }, id: number) {
		if (event.detail === 0) {
			const cards = [...scroller.querySelectorAll('[data-toast]:not([inert] *)')];
			const at = cards.findIndex((card) => card.contains(event.currentTarget));
			const next = (cards[at + 1] ?? cards[at - 1])?.querySelector<HTMLElement>('[data-close]');
			(next ?? cameFrom)?.focus();
		}
		toast.dismiss(id);
	}
</script>

{#snippet card(item: ToastItem)}
	<div
		data-toast
		class="pointer-events-auto flex items-start gap-2.5 rounded-panel border border-line-strong bg-surface-raised p-3 text-sm text-ink shadow-panel"
		role="presentation"
		onmouseenter={() => pauseToast(item.id)}
		onmouseleave={({ currentTarget: card }) => {
			if (!card.contains(document.activeElement)) resumeToast(item.id);
		}}
		onfocusin={() => pauseToast(item.id)}
		onfocusout={({ currentTarget: card }) => {
			if (!card.matches(':hover')) resumeToast(item.id);
		}}
	>
		{#if item.kind === 'success'}
			<CheckCircleIcon
				weight="light"
				aria-hidden="true"
				class="mt-px size-4.5 shrink-0 text-green"
			/>
		{:else if item.kind === 'info'}
			<InfoIcon weight="light" aria-hidden="true" class="mt-px size-4.5 shrink-0 text-ink-muted" />
		{:else}
			<WarningCircleIcon
				weight="light"
				aria-hidden="true"
				class="mt-px size-4.5 shrink-0 text-red"
			/>
		{/if}
		<div class="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-1 touch:gap-y-3">
			<div class="min-w-0 flex-1 basis-28 wrap-anywhere">
				{#if item.title}<p class="font-medium">{item.title}</p>{/if}
				<p class={item.title ? 'text-ink-muted' : 'text-ink'}>{item.message}</p>
			</div>
			{#if item.action}
				{@const { label, onclick } = item.action}
				<TextAction
					class="-my-0.75 text-left font-medium wrap-anywhere touch:-mx-1.5 touch:-my-3 touch:px-1.5 touch:py-3"
					onclick={(event) => {
						dismiss(event, item.id);
						onclick();
					}}
				>
					{label}
				</TextAction>
			{/if}
		</div>
		<button
			data-close
			type="button"
			class={cn(iconButtonClass({ size: 'sm' }), 'touch:-my-2 touch:-mr-2')}
			aria-label={dismissLabel}
			onclick={(event) => dismiss(event, item.id)}
		>
			<XIcon size="1rem" weight="light" aria-hidden="true" />
		</button>
	</div>
{/snippet}

<section
	data-toaster
	aria-label={label}
	class={cn(
		'pointer-events-none fixed right-4 z-80 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2',
		// Above a bar at the window's bottom, which sets `--bottom-bar-height`, and a phone's gesture bar.
		'bottom-[calc(1rem+max(var(--bottom-bar-height,0px),var(--spacing-safe-bottom)))]',
		'max-h-[calc(100dvh-2rem-max(var(--bottom-bar-height,0px),var(--spacing-safe-bottom))-var(--spacing-safe-top))]',
		'touch:inset-x-0 touch:mx-auto touch:w-[min(40rem,calc(100vw-1rem))]',
		// At the window's top while a sheet is open, whose title or buttons it would cover, unless a layer
		// over the whole window hides that sheet and has its own buttons at the top.
		'touch:[:root:has([data-sheet][data-state=open]):not(:has([data-full-window][data-state=open]))_&]:top-[calc(0.5rem+var(--spacing-safe-top))]',
		'touch:[:root:has([data-sheet][data-state=open]):not(:has([data-full-window][data-state=open]))_&]:bottom-auto',
		className
	)}
>
	<!-- The padding holds the cards' shadows, which scrolling would clip. It can reach past the window's
	     edge, and the scrollbar with it, so none is drawn. -->
	<div
		bind:this={scroller}
		class="-m-12 flex min-h-0 scroll-p-12 [scrollbar-width:none] flex-col gap-[inherit] overflow-y-auto p-12"
		role="presentation"
		onfocusin={({ currentTarget: box, relatedTarget: from }) => {
			if (from instanceof HTMLElement && !box.contains(from)) cameFrom = from;
		}}
		onscroll={({ currentTarget: box }) =>
			(atEnd = box.scrollHeight - box.scrollTop - box.clientHeight < 8)}
	>
		<!-- Live regions without the alert and status roles: these stay mounted while empty, and a role here
		     made `getByRole('alert')` find them beside the page's own Alert. -->
		<div aria-live="assertive" aria-atomic="false" class="flex flex-col gap-2">
			{#each errors as item (item.id)}<div
					in:fly={{ y: motion.distance(12), duration: 180 }}
					out:fade={{ duration: 120 }}
					animate:flip={{ duration: motion.duration(180) }}
				>
					{@render card(item)}
				</div>{/each}
		</div>
		<div aria-live="polite" aria-atomic="false" class="flex flex-col gap-2">
			{#each passing as item (item.id)}<div
					in:fly={{ y: motion.distance(12), duration: 180 }}
					out:fade={{ duration: 120 }}
					animate:flip={{ duration: motion.duration(180) }}
				>
					{@render card(item)}
				</div>{/each}
		</div>
	</div>
</section>
