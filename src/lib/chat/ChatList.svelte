<script lang="ts">
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import PlusIcon from 'phosphor-svelte/lib/PlusIcon';
	import type { Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import Button from '../Button.svelte';
	import { cn } from '../cn.js';

	interface Props {
		/** The navigation's accessible name. */
		label?: string;
		/** The text of the control that starts a chat. */
		newLabel?: string;
		/** Makes that control a link. Without this and `onnew` there is none. */
		newHref?: string;
		/** Marks the link as the current page, while no chat is open. */
		newCurrent?: boolean;
		/**
		 * Makes the control a button. With `newHref` it is called as the link is followed, but not for
		 * a press that opens it elsewhere; `event.preventDefault()` keeps the page.
		 */
		onnew?: (event: MouseEvent) => void;
		/** A field between the new-chat control and the list, such as a `SearchField`. */
		search?: Snippet;
		/** `ChatGroup`s, and whatever goes under them. */
		children: Snippet;
		/**
		 * Where a page's two parts are stacked, as on a phone, the search field and the list are
		 * behind a button. Following a link in the list folds them again, and so does a new chat.
		 */
		fold?: boolean;
		/** The text of that button. */
		foldLabel?: string;
		/** Shown after `foldLabel`, such as the number of chats. */
		count?: number;
		/** Whether the folded list is showing. */
		unfolded?: boolean;
		/** Bound the height here and the list scrolls inside it. */
		class?: string;
	}

	let {
		label = 'Chats',
		newLabel = 'New chat',
		newHref,
		newCurrent = false,
		onnew,
		search,
		children,
		fold = false,
		foldLabel = 'Earlier chats',
		count,
		unfolded = $bindable(),
		class: className
	}: Props = $props();

	const id = $props.id();
	const creates = $derived(newHref !== undefined || onnew !== undefined);

	let toggle = $state<HTMLDivElement>();

	// Such a press opens a link elsewhere and leaves this page as it is.
	const elsewhere = (event: MouseEvent) =>
		event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;

	function start(event: MouseEvent) {
		if (newHref !== undefined && elsewhere(event)) return;
		unfolded = false;
		onnew?.(event);
	}

	const foldOnLink: Attachment<HTMLElement> = (node) => {
		const follow = (event: MouseEvent) => {
			if (!fold || !unfolded || elsewhere(event)) return;
			if (!(event.target as Element).closest('a[href]')) return;
			const button = toggle?.querySelector('button');
			// Where the button isn't drawn nothing folds away, so the focus stays.
			if (button?.getClientRects().length && node.contains(document.activeElement)) {
				button.focus({ preventScroll: true });
			}
			unfolded = false;
		};
		node.addEventListener('click', follow);
		return () => node.removeEventListener('click', follow);
	};
</script>

{#snippet started()}
	<PlusIcon size={18} weight="light" aria-hidden="true" class="shrink-0" />
	<span class="min-w-0">{newLabel}</span>
{/snippet}

<nav aria-label={label} class={cn('flex min-h-0 flex-col gap-2', className)}>
	{#if creates || fold}
		<div class={cn('flex shrink-0 flex-wrap items-center gap-2', !creates && 'beside:hidden')}>
			{#if newHref !== undefined}
				<Button
					href={newHref}
					aria-current={newCurrent ? 'page' : undefined}
					onclick={start}
					class={cn('grow gap-2', newCurrent && 'bg-row-selected')}
				>
					{@render started()}
				</Button>
			{:else if onnew}
				<Button onclick={start} class="grow gap-2">
					{@render started()}
				</Button>
			{/if}
			{#if fold}
				<div bind:this={toggle} class="ml-auto flex beside:hidden">
					<Button
						variant="ghost"
						aria-expanded={!!unfolded}
						aria-controls={id}
						onclick={() => (unfolded = !unfolded)}
						class="gap-1.5"
					>
						<span class="min-w-0">
							{foldLabel}
							{#if count !== undefined}
								<span class="text-ink-muted tabular-nums">({count})</span>
							{/if}
						</span>
						<CaretDownIcon
							size={16}
							weight="light"
							aria-hidden="true"
							class={cn(
								'shrink-0 text-ink-muted transition-transform duration-fast',
								unfolded && 'rotate-180'
							)}
						/>
					</Button>
				</div>
			{/if}
		</div>
	{/if}
	<div
		{id}
		class={cn(
			'flex min-h-0 flex-col gap-2',
			fold && 'stacked:max-h-[50dvh] stacked:border-b stacked:border-line stacked:pb-2',
			fold && !unfolded && 'stacked:hidden'
		)}
		{@attach foldOnLink}
	>
		{#if search}
			<div class="shrink-0">{@render search()}</div>
		{/if}
		<!-- The padding keeps a focus ring at the edge from being cut off by the scrolling. -->
		<div class="relative -m-0.75 flex min-h-0 flex-col gap-4 overflow-y-auto p-0.75">
			{@render children()}
		</div>
	</div>
</nav>
