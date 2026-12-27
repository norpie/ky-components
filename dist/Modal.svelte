<script lang="ts">
	import { Dialog } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import {
		dialogContent,
		dialogDescription,
		dialogOverlay,
		dialogTitle,
		ignoreToaster
	} from './dialog.js';

	interface Props {
		open?: boolean;
		title: string;
		description?: string;
		/**
		 * On opening, focus moves into the dialog and stays there until it closes. Set false only for a
		 * dialog shown open as an illustration: it then neither takes focus nor holds it, and does not
		 * lock the page's scroll.
		 */
		trapFocus?: boolean;
		children: Snippet;
	}

	let { open = $bindable(), title, description, trapFocus = true, children }: Props = $props();

	let content = $state<HTMLElement | null>(null);

	// bits-ui focuses the first control in the next frame, right after this returns. In a dialog too tall
	// for the window that can scroll the title out of sight, so the dialog itself takes the focus instead.
	function startAtTop() {
		queueMicrotask(() =>
			requestAnimationFrame(() => {
				if (!content?.scrollTop) return;
				content.focus({ preventScroll: true });
				content.scrollTop = 0;
			})
		);
	}
</script>

<Dialog.Root bind:open={() => open ?? false, (next) => (open = next)}>
	<Dialog.Portal>
		<Dialog.Overlay class={dialogOverlay} />
		<Dialog.Content
			bind:ref={content}
			{trapFocus}
			preventScroll={trapFocus}
			onOpenAutoFocus={(e) => {
				if (trapFocus) startAtTop();
				else e.preventDefault();
			}}
			onInteractOutside={ignoreToaster}
			class={dialogContent}
		>
			<Dialog.Title class={dialogTitle}>{title}</Dialog.Title>
			{#if description}
				<Dialog.Description class={dialogDescription}>{description}</Dialog.Description>
			{/if}
			<!-- A plain block, so its margin collapses with one the content's first element already has. -->
			<div class="mt-4">{@render children()}</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
