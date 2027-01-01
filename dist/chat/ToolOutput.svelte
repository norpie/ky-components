<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		/** What the text is, such as "Input". */
		label?: string;
		text?: string;
		/**
		 * Takes the place of `text`, such as highlighted code. It goes inside a `pre`, so give it spans
		 * and no `pre` of its own.
		 */
		children?: Snippet;
		failed?: boolean;
		/** Written where there is no text. */
		empty?: string;
		/** A note under the text, such as that it was cut short. */
		cut?: string | Snippet;
		/** Names the box while it scrolls, where there is no `label`. */
		regionLabel?: string;
		class?: string;
		textClass?: string;
	}

	let {
		label,
		text,
		children,
		failed = false,
		empty = 'No output',
		cut,
		regionLabel = 'Output',
		class: className,
		textClass,
		...rest
	}: Props = $props();

	let overflows = $state(false);

	// A box that scrolls has to take the keyboard's focus; one that doesn't is no stop on the way.
	const measure: Attachment<HTMLElement> = (box) => {
		const observer = new ResizeObserver(() => {
			overflows = box.scrollHeight > box.clientHeight;
		});
		observer.observe(box);
		// The box stops growing at its full height, and what is in it doesn't.
		if (box.firstElementChild) observer.observe(box.firstElementChild);
		return () => observer.disconnect();
	};
</script>

<div {...rest} class={cn('flex min-w-0 flex-col gap-1', className)}>
	{#if label}
		<span class="text-xs text-ink-muted">{label}</span>
	{/if}
	{#if children || text}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<pre
			{@attach measure}
			tabindex={overflows ? 0 : undefined}
			role={overflows ? 'region' : undefined}
			aria-label={overflows ? (label ?? regionLabel) : undefined}
			class={cn(
				'max-h-[20rem] min-w-0 overflow-y-auto rounded-control bg-chrome px-3 py-2 font-mono text-xs wrap-anywhere whitespace-pre-wrap -outline-offset-2',
				failed && 'text-red',
				textClass
			)}><code class="block">{#if children}{@render children()}{:else}{text}{/if}</code></pre>
	{:else}
		<span class="text-xs text-ink-muted">{empty}</span>
	{/if}
	{#if cut}
		<div class="text-xs wrap-anywhere text-ink-muted">
			{#if typeof cut === 'string'}{cut}{:else}{@render cut()}{/if}
		</div>
	{/if}
</div>
