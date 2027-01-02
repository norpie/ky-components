<script lang="ts">
	import { AlertDialog } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import Alert from './Alert.svelte';
	import Button from './Button.svelte';
	import { cn } from './cn.js';
	import {
		dialogContent,
		dialogDescription,
		dialogOverlay,
		dialogTitle,
		type DialogAttributes
	} from './dialog.js';
	import DialogActions from './DialogActions.svelte';
	import { createOverlay } from './overlay.svelte.js';
	import TooltipSideScope from './TooltipSideScope.svelte';

	interface Props extends DialogAttributes {
		open?: boolean;
		/** The question: "Delete this record?" */
		title: string;
		/**
		 * What confirming does, and whether it can be undone. A snippet can hold paragraphs, a list or a
		 * link.
		 */
		description?: string | Snippet;
		/** The confirm button's look. With `danger`, focus starts on Cancel, unless `focus` says otherwise. */
		variant?: 'primary' | 'danger';
		/** The button the focus starts on. */
		focus?: 'cancel' | 'confirm';
		/** Whether Back closes it on a phone or a touch screen. */
		history?: boolean;
		confirmLabel?: string;
		cancelLabel?: string;
		/**
		 * The action. The dialog is busy until the promise it returns settles, then closes. If it throws
		 * or rejects, the dialog stays open and shows the error's message.
		 */
		onconfirm: () => unknown;
		/** Announced while the action runs. */
		busyText?: string;
		/** Shown when the action fails with something that isn't an `Error`, or has no message. */
		errorText?: string;
		/**
		 * Set false only for a dialog shown open as an illustration: it then neither takes focus nor holds
		 * it, does not lock the page's scroll and leaves Back alone.
		 */
		trapFocus?: boolean;
	}

	let {
		open = $bindable(),
		title,
		description,
		variant = 'primary',
		focus,
		history: useHistory = true,
		confirmLabel = 'Confirm',
		cancelLabel = 'Cancel',
		onconfirm,
		busyText = 'Working…',
		errorText = 'Something went wrong. Try again.',
		trapFocus = true,
		...rest
	}: Props = $props();

	let isOpen = $derived(open ?? false);
	let busy = $state(false);
	let error = $state<string>();
	let cancelButton = $state<HTMLElement | null>(null);
	let confirmButton = $state<HTMLElement | null>(null);

	const overlay = createOverlay({
		open: () => isOpen,
		close: () => {
			if (!busy) open = false;
		},
		sheet: () => false,
		history: () => useHistory && trapFocus,
		backs: 'touch'
	});

	// The host can close the dialog while its action runs, and ask another question. Each opening starts
	// clean, and a result that belongs to an earlier one is dropped.
	let opening = 0;
	$effect(() => {
		if (!isOpen) return;
		opening++;
		busy = false;
		error = undefined;
	});

	async function confirm() {
		if (busy) return;
		const current = opening;
		error = undefined;
		busy = true;
		try {
			await onconfirm();
			if (current === opening) open = false;
		} catch (reason) {
			if (current === opening) error = (reason instanceof Error && reason.message) || errorText;
		} finally {
			if (current === opening) busy = false;
		}
	}

	// The key that opened the question can still be down when the focus arrives on a button.
	function ignoreHeld(event: KeyboardEvent) {
		if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
	}

	function focusFirst(event: Event) {
		event.preventDefault();
		if (!trapFocus) return;
		requestAnimationFrame(() =>
			((focus ?? (variant === 'danger' ? 'cancel' : 'confirm')) === 'cancel'
				? cancelButton
				: confirmButton
			)?.focus({ preventScroll: true })
		);
	}
</script>

<!-- Every way bits-ui has of closing the dialog goes through this binding. -->
<AlertDialog.Root
	bind:open={
		() => isOpen,
		(next) => {
			if (!busy) open = next;
		}
	}
>
	{#key overlay.place}
		<AlertDialog.Portal>
			<TooltipSideScope side="right">
				<!-- Above a Modal, wherever the two are declared, and below the menus' z-70. -->
				<AlertDialog.Overlay class={cn(dialogOverlay, 'z-62')} />
				<AlertDialog.Content
					{...rest}
					{trapFocus}
					preventScroll={trapFocus}
					onOpenAutoFocus={focusFirst}
					class={cn(dialogContent, 'z-62 w-[min(26.25rem,calc(100vw-2rem))] overflow-y-auto p-6')}
				>
					<AlertDialog.Title class={dialogTitle}>{title}</AlertDialog.Title>
					{#if description}
						<AlertDialog.Description class={dialogDescription}>
							{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
						</AlertDialog.Description>
					{/if}
					{#if error}
						<Alert tone="error" class="mt-4">{error}</Alert>
					{/if}
					<!-- `aria-disabled` while busy: a natively disabled button loses the focus it holds. -->
					<DialogActions class="mt-6">
						<AlertDialog.Cancel bind:ref={cancelButton} onkeydown={ignoreHeld}>
							{#snippet child({ props })}
								<Button {...props} aria-disabled={busy || undefined} class="py-1.5 wrap-anywhere">
									{cancelLabel}
								</Button>
							{/snippet}
						</AlertDialog.Cancel>
						<AlertDialog.Action bind:ref={confirmButton} onclick={confirm} onkeydown={ignoreHeld}>
							{#snippet child({ props })}
								<Button
									{...props}
									variant={variant === 'danger' ? 'danger-solid' : variant}
									{busy}
									{busyText}
									class="py-1.5 wrap-anywhere"
								>
									{confirmLabel}
								</Button>
							{/snippet}
						</AlertDialog.Action>
					</DialogActions>
				</AlertDialog.Content>
			</TooltipSideScope>
		</AlertDialog.Portal>
	{/key}
</AlertDialog.Root>
