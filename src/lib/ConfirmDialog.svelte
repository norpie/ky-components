<script lang="ts">
	import { AlertDialog } from 'bits-ui';
	import Alert from './Alert.svelte';
	import Button from './Button.svelte';
	import { cn } from './cn.js';
	import { dialogContent, dialogDescription, dialogOverlay, dialogTitle } from './dialog.js';
	import DialogActions from './DialogActions.svelte';
	import Spinner from './Spinner.svelte';

	interface Props {
		open?: boolean;
		/** The question: "Delete this record?" */
		title: string;
		/** What confirming does, and whether it can be undone. */
		description?: string;
		/** The confirm button's look. With `danger`, focus starts on Cancel. */
		variant?: 'primary' | 'danger';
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
		 * it, and does not lock the page's scroll.
		 */
		trapFocus?: boolean;
	}

	let {
		open = $bindable(),
		title,
		description,
		variant = 'primary',
		confirmLabel = 'Confirm',
		cancelLabel = 'Cancel',
		onconfirm,
		busyText = 'Working…',
		errorText = 'Something went wrong. Try again.',
		trapFocus = true
	}: Props = $props();

	let isOpen = $derived(open ?? false);
	let busy = $state(false);
	let error = $state<string>();
	let cancelButton = $state<HTMLElement | null>(null);
	let confirmButton = $state<HTMLElement | null>(null);

	// The host can close the dialog while its action runs, and ask another question. Each opening starts
	// clean, and a result that belongs to an earlier one is dropped.
	let opening = 0;
	$effect(() => {
		if (isOpen) opening++;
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

	function focusFirst(event: Event) {
		event.preventDefault();
		if (!trapFocus) return;
		requestAnimationFrame(() =>
			(variant === 'danger' ? cancelButton : confirmButton)?.focus({ preventScroll: true })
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
	<AlertDialog.Portal>
		<!-- Above a Modal, wherever the two are declared, and below the menus' z-70. -->
		<AlertDialog.Overlay class={cn(dialogOverlay, 'z-62')} />
		<AlertDialog.Content
			{trapFocus}
			preventScroll={trapFocus}
			onOpenAutoFocus={focusFirst}
			class={cn(dialogContent, 'z-63')}
		>
			<AlertDialog.Title class={dialogTitle}>{title}</AlertDialog.Title>
			{#if description}
				<AlertDialog.Description class={dialogDescription}>
					{description}
				</AlertDialog.Description>
			{/if}
			{#if error}
				<Alert tone="error" class="mt-4">{error}</Alert>
			{/if}
			<!-- `aria-disabled` while busy: a natively disabled button loses the focus it holds. -->
			<DialogActions class="mt-5">
				<AlertDialog.Cancel bind:ref={cancelButton}>
					{#snippet child({ props })}
						<Button {...props} aria-disabled={busy || undefined} class="py-1.5 wrap-anywhere">
							{cancelLabel}
						</Button>
					{/snippet}
				</AlertDialog.Cancel>
				<AlertDialog.Action bind:ref={confirmButton} onclick={confirm}>
					{#snippet child({ props })}
						<Button
							{...props}
							{variant}
							aria-disabled={busy || undefined}
							class="gap-2 py-1.5 wrap-anywhere"
						>
							{#if busy}
								<span aria-hidden="true" class="inline-flex">
									<Spinner class="border-white/40 border-t-white" />
								</span>
							{/if}
							{confirmLabel}
						</Button>
					{/snippet}
				</AlertDialog.Action>
			</DialogActions>
			<span role="status" class="sr-only">{busy ? busyText : ''}</span>
		</AlertDialog.Content>
	</AlertDialog.Portal>
</AlertDialog.Root>
