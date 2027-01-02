<script lang="ts">
	import PaperclipIcon from 'phosphor-svelte/lib/PaperclipIcon';
	import type { Snippet } from 'svelte';
	import { cn } from '../cn.js';
	import { hasFiles } from './composer.js';

	interface Props {
		/** The files dropped anywhere on the content, unfiltered. */
		onfiles: (files: File[]) => void;
		/** Said over the content while files are dragged over it. */
		label?: string;
		/** Leaves drags to what is inside, and to the browser. */
		disabled?: boolean;
		children: Snippet;
		class?: string;
	}

	let {
		onfiles,
		label = 'Drop files to attach them',
		disabled = false,
		children,
		class: className
	}: Props = $props();

	let root: HTMLDivElement | undefined;
	let over = $state(false);

	// In the capture phase, so that a composer inside doesn't take the drop a second time.
	function ondragover(event: DragEvent) {
		if (disabled || !hasFiles(event)) return;
		event.preventDefault();
		if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
		over = true;
	}

	function ondragleave(event: DragEvent) {
		if (!root?.contains(event.relatedTarget as Node | null)) over = false;
	}

	function ondrop(event: DragEvent) {
		over = false;
		if (disabled || !hasFiles(event)) return;
		event.preventDefault();
		event.stopPropagation();
		const files = [...(event.dataTransfer?.files ?? [])];
		if (files.length) onfiles(files);
	}
</script>

<div
	bind:this={root}
	role="presentation"
	ondragovercapture={ondragover}
	ondragleavecapture={ondragleave}
	ondropcapture={ondrop}
	class={cn('relative', className)}
>
	{@render children()}
	{#if over && !disabled}
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 z-30 rounded-panel border-2 border-dashed border-accent-ink bg-canvas/90 transition-opacity duration-fast starting:opacity-0"
		>
			<!-- As high as the window at most and stuck to its top: the chat may be as long as the page. -->
			<div
				class="sticky top-0 flex h-full max-h-dvh flex-col items-center justify-center gap-2 p-4"
			>
				<PaperclipIcon size={32} weight="light" class="shrink-0 text-accent-ink" />
				<span class="text-center text-base font-medium text-ink">{label}</span>
			</div>
		</div>
	{/if}
</div>
