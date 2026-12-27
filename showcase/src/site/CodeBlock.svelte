<script lang="ts">
	import { cn, TextAction } from 'ky-components';
	import { createCopier } from './clipboard.svelte.js';

	interface Props {
		source: string;
		html: string;
		/** Show a Copy button in the corner; off where the caller has its own. */
		copyable?: boolean;
		class?: string;
	}

	let { source, html, copyable = true, class: className }: Props = $props();

	const copier = createCopier(() => source);
</script>

<div class={cn('relative', className)}>
	{#if copyable}
		<TextAction class="absolute top-2 right-3 touch:top-0" onclick={copier.copy}>
			<span class="bg-chrome pl-2">{copier.copied ? 'Copied' : 'Copy'}</span>
		</TextAction>
	{/if}
	<div
		class={cn(
			'overflow-x-auto p-3 font-mono text-xs [tab-size:2] [&_pre]:whitespace-pre',
			copyable && 'pr-16'
		)}
	>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html html}
	</div>
</div>
