<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import { prefersReducedMotion } from 'svelte/motion';
	import { cn } from './cn.js';
	import { pauseToast, resumeToast, toast, toasts, type ToastItem } from './toast.svelte.js';

	/**
	 * Where toasts from `toast.success` and `toast.error` appear. Mount it once, near the
	 * root. Errors go in an alert region and stay until dismissed; successes go in a status
	 * region and time out.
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
	let successes = $derived(toasts().filter((item) => item.kind === 'success'));
	let ms = $derived(prefersReducedMotion.current ? 0 : 160);

	let scroller: HTMLElement;
	let atEnd = true;

	// New toasts join at the bottom. Somebody who scrolled up to read an earlier one stays there.
	$effect(() => {
		if (toasts().length > 0 && atEnd) scroller.scrollTop = scroller.scrollHeight;
	});

	let cameFrom: HTMLElement | null = null;

	// Dismissing by keyboard moves the focus to the next toast, or after the last one back to where it was
	// before. A pointer's click reports a `detail` of 1 or more, and leaves the focus alone: on the next
	// toast it would hold up that toast's countdown.
	function dismiss(event: MouseEvent & { currentTarget: HTMLElement }, id: number) {
		if (event.detail === 0) {
			const buttons = [...scroller.querySelectorAll<HTMLElement>('button:not([inert] *)')];
			const at = buttons.indexOf(event.currentTarget);
			(buttons[at + 1] ?? buttons[at - 1] ?? cameFrom)?.focus();
		}
		toast.dismiss(id);
	}
</script>

{#snippet card(item: ToastItem)}
	<div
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
		<svg
			class={cn('mt-px size-4.5 shrink-0', item.kind === 'success' ? 'text-green' : 'text-red')}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.5"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			{#if item.kind === 'success'}
				<circle cx="12" cy="12" r="9" />
				<path d="M8 12.5l3 3 5-6" />
			{:else}
				<circle cx="12" cy="12" r="9" />
				<path d="M12 7.5v5.5M12 16.2v.3" />
			{/if}
		</svg>
		<div class="min-w-0 flex-1 break-words">
			{#if item.title}<p class="font-medium">{item.title}</p>{/if}
			<p class={item.title ? 'text-ink-muted' : 'text-ink'}>{item.message}</p>
		</div>
		<button
			type="button"
			class="grid size-7 shrink-0 place-items-center rounded-control text-ink-muted hover:bg-surface-strong hover:text-ink"
			aria-label={dismissLabel}
			onclick={(event) => dismiss(event, item.id)}
		>
			<svg
				class="size-4"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				aria-hidden="true"
			>
				<path d="M6 6l12 12M18 6L6 18" />
			</svg>
		</button>
	</div>
{/snippet}

<section
	data-toaster
	aria-label={label}
	class={cn(
		'pointer-events-none fixed right-4 bottom-4 z-80 flex max-h-[calc(100dvh-2rem)] w-[min(24rem,calc(100vw-2rem))] flex-col gap-2',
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
					in:fly={{ y: 8, duration: ms }}
					out:fade={{ duration: ms }}
					animate:flip={{ duration: ms }}
				>
					{@render card(item)}
				</div>{/each}
		</div>
		<div aria-live="polite" aria-atomic="false" class="flex flex-col gap-2">
			{#each successes as item (item.id)}<div
					in:fly={{ y: 8, duration: ms }}
					out:fade={{ duration: ms }}
					animate:flip={{ duration: ms }}
				>
					{@render card(item)}
				</div>{/each}
		</div>
	</div>
</section>
