<script lang="ts">
	import { Dialog } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { dialogContent, dialogDescription, dialogOverlay, dialogTitle } from './dialog.js';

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

	let { open = $bindable(false), title, description, trapFocus = true, children }: Props = $props();
</script>

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay class={dialogOverlay} />
		<Dialog.Content
			{trapFocus}
			preventScroll={trapFocus}
			onOpenAutoFocus={(e) => {
				if (!trapFocus) e.preventDefault();
			}}
			class={dialogContent}
		>
			<Dialog.Title class={dialogTitle}>{title}</Dialog.Title>
			{#if description}
				<Dialog.Description class={dialogDescription}>{description}</Dialog.Description>
			{/if}
			{@render children()}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
