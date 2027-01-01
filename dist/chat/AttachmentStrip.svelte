<script lang="ts" generics="I extends AttachmentItem">
	import FileIcon from 'phosphor-svelte/lib/FileIcon';
	import WarningIcon from 'phosphor-svelte/lib/WarningIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import { tick, untrack } from 'svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import { cn } from '../cn.js';
	import { iconButtonClass } from '../iconButton.js';
	import Spinner from '../Spinner.svelte';
	import { getComposer } from './composer.js';
	import type { AttachmentItem } from './types.js';

	type Props = {
		items: I[];
		/** Without it the tiles have no remove button. */
		onremove?: (item: I) => void;
		/** Tiles of 64 or 48 px. `sm` is for a message being edited. */
		size?: 'md' | 'sm';
		/** What went wrong with the attachments, under the strip. */
		error?: string | null;
		/** Without it the error has no dismiss button. */
		ondismiss?: () => void;
		removeLabel?: (item: I) => string;
		dismissLabel?: string;
		/** The line under the strip for a file that failed with a `problem`. */
		problemText?: (item: I) => string;
		/** Said of a tile that is uploading. */
		uploadingLabel?: string;
		/** Said of a tile that failed. */
		failedLabel?: string;
		/** The list's accessible name. */
		label?: string;
		class?: string;
	};

	let {
		items,
		onremove,
		size = 'md',
		error,
		ondismiss,
		removeLabel = (item: I) => `Remove ${item.name}`,
		dismissLabel = 'Dismiss',
		problemText = (item: I) => `${item.name}: ${item.problem}`,
		uploadingLabel = 'Uploading',
		failedLabel = 'Failed',
		label = 'Attachments',
		class: className
	}: Props = $props();

	const composer = getComposer();
	// By item, what it was when its picture last didn't load. Another state or address is another try:
	// the picture may be there once it is uploaded.
	const broken = new SvelteMap<string | number, string>();
	const version = (item: I) => `${item.state ?? 'ready'} ${item.url}`;

	let list = $state<HTMLUListElement>();
	// Held until the item is gone, since a host may remove it only once a server has.
	let removed: { id: string | number; index: number } | undefined;

	const focusLost = () =>
		document.activeElement === null || document.activeElement === document.body;

	function remove(event: MouseEvent, item: I, index: number) {
		// A click without a count comes from the keyboard.
		removed = event.detail === 0 ? { id: item.id, index } : undefined;
		onremove?.(item);
	}

	$effect(() => {
		const ids = items.map((item) => item.id);
		untrack(() => {
			if (!removed || ids.includes(removed.id)) return;
			const { index } = removed;
			removed = undefined;
			// The focus may have been moved on while a server was asked.
			if (!focusLost()) return;
			const buttons = list?.querySelectorAll<HTMLButtonElement>('[data-remove]');
			const next = buttons?.[index] ?? buttons?.[index - 1];
			if (next) next.focus();
			else composer?.focusBack();
		});
	});

	async function dismiss(event: MouseEvent) {
		const byKeyboard = event.detail === 0;
		ondismiss?.();
		await tick();
		if (byKeyboard && focusLost()) composer?.focusBack();
	}
</script>

{#if items.length || error}
	<div class={cn('grid min-w-0 grid-cols-[minmax(0,1fr)] gap-1', className)}>
		{#if items.length}
			<!-- The padding keeps a focus ring inside the scroller, which clips. -->
			<ul
				bind:this={list}
				aria-label={label}
				class="-m-1 flex gap-2 overflow-x-auto overscroll-x-contain p-1"
			>
				{#each items as item, index (item.id)}
					{@const uploading = item.state === 'uploading'}
					{@const failed = item.state === 'failed'}
					<li
						aria-busy={uploading ? 'true' : undefined}
						title={item.name}
						class={cn('relative shrink-0', size === 'sm' ? 'size-[3rem]' : 'size-[4rem]')}
					>
						<div
							class={cn(
								'size-full overflow-hidden rounded-control border border-line bg-chrome',
								failed && 'border-2 border-red'
							)}
						>
							{#if item.url && broken.get(item.id) !== version(item)}
								<img
									src={item.url}
									alt=""
									onload={() => broken.delete(item.id)}
									onerror={() => broken.set(item.id, version(item))}
									class={cn('size-full object-cover', uploading && 'opacity-50')}
								/>
							{:else}
								<span
									aria-hidden="true"
									class={cn(
										'flex size-full flex-col items-start justify-end px-1.25 pb-1 text-ink-muted',
										uploading && 'opacity-50'
									)}
								>
									{#if !uploading && !failed}
										<FileIcon size={size === 'sm' ? 16 : 22} weight="light" />
									{/if}
									<span class="max-w-full truncate text-2xs">{item.name}</span>
								</span>
							{/if}
						</div>
						{#if uploading || failed}
							<span
								aria-hidden="true"
								class="pointer-events-none absolute inset-0 flex items-center justify-center"
							>
								<span class="flex rounded-full bg-surface-raised p-1">
									{#if uploading}
										<Spinner />
									{:else}
										<WarningIcon size={16} class="text-red" />
									{/if}
								</span>
							</span>
						{/if}
						<span class="sr-only top-0 left-0">
							{item.name}{uploading ? `, ${uploadingLabel}` : ''}{failed ? `, ${failedLabel}` : ''}
						</span>
						{#if onremove}
							<button
								type="button"
								data-remove
								aria-label={removeLabel(item)}
								onmousedown={(event) => event.preventDefault()}
								onclick={(event) => remove(event, item, index)}
								class="absolute top-0.5 right-0.5 grid size-[1.25rem] place-items-center rounded-full bg-overlay-strong text-on-overlay focus-visible:-outline-offset-2 focus-visible:outline-on-overlay touch:after:absolute touch:after:-top-0.5 touch:after:-right-0.5 touch:after:size-touch"
							>
								<XIcon size={12} weight="bold" aria-hidden="true" />
							</button>
						{/if}
					</li>
				{/each}
			</ul>
		{/if}
		{#if items.length}
			<!-- Drawn before a file fails, so that the reason is announced; out of the flow while empty. -->
			<ul aria-live="polite" class="grid gap-0.5 px-1.5 text-xs text-red empty:absolute">
				{#each items as item (item.id)}
					{#if item.state === 'failed' && item.problem}
						<li class="wrap-break-word">{problemText(item)}</li>
					{/if}
				{/each}
			</ul>
		{/if}
		{#if error}
			<div role="alert" class="flex items-center gap-2 px-1.5 text-xs text-red">
				<span class="min-w-0 flex-1 wrap-break-word">{error}</span>
				{#if ondismiss}
					<button
						type="button"
						aria-label={dismissLabel}
						onmousedown={(event) => event.preventDefault()}
						onclick={dismiss}
						class={iconButtonClass({ size: 'sm' })}
					>
						<XIcon size={16} weight="light" aria-hidden="true" />
					</button>
				{/if}
			</div>
		{/if}
	</div>
{/if}
