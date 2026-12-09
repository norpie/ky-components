<script lang="ts">
	import { Dialog } from 'bits-ui';
	import type { Snippet } from 'svelte';

	interface Props {
		open?: boolean;
		title: string;
		description?: string;
		children: Snippet;
	}

	let { open = $bindable(false), title, description, children }: Props = $props();
</script>

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-60 bg-scrim" />
		<Dialog.Content
			class="fixed top-1/2 left-1/2 z-61 w-[min(27.5rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-panel border border-line-strong bg-surface-raised p-5 shadow-panel"
		>
			<Dialog.Title class="text-xl font-medium text-ink">{title}</Dialog.Title>
			{#if description}
				<Dialog.Description class="mt-3 text-sm text-ink-muted">{description}</Dialog.Description>
			{/if}
			{@render children()}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
