<script lang="ts">
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import { fade } from 'svelte/transition';
	import { cn } from './cn.js';

	interface Props {
		/**
		 * Turning `true` shows the mark for two seconds, after which it fades although this stays
		 * `true`. Set it `false` when saving starts again, which hides the mark at once.
		 */
		saved: boolean;
		/** The word beside the check. On a phone only the check is drawn. */
		text?: string;
		class?: string;
	}

	let { saved, text = 'Saved', class: className }: Props = $props();

	let shown = $state(false);

	$effect(() => {
		shown = saved;
		if (!saved) return;
		const timer = setTimeout(() => (shown = false), 2000);
		return () => clearTimeout(timer);
	});
</script>

<!-- The status is there before the text, so that a screen reader announces it. -->
<span role="status" class={cn('inline-flex text-xs text-green', className)}>
	{#if shown}
		<span
			class="inline-flex items-center gap-1 transition-[opacity,translate] duration-base ease-enter starting:translate-x-1 starting:opacity-0"
			out:fade={{ duration: saved ? 240 : 0 }}
		>
			<span class="flex" aria-hidden="true"><CheckIcon size={14} weight="light" /></span>
			<span class="top-0 left-0 max-md:sr-only">{text}</span>
		</span>
	{/if}
</span>
