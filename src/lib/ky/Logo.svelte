<script lang="ts">
	import { cn } from '../cn.js';
	import { icon, mark, wordmark } from './brand/shapes.js';

	interface Props {
		/** The mark, the mark redrawn on a 16 px grid for that size, or the mark beside "K/Y". */
		variant?: 'mark' | 'icon' | 'wordmark';
		/** What screen readers call it. An empty string hides it from them. */
		label?: string;
		/** Sets the size by height; without one it is as tall as the text's size. */
		class?: string;
	}

	let { variant = 'mark', label = 'K/Y', class: className }: Props = $props();

	let { viewBox } = $derived({ mark, icon, wordmark }[variant]);
</script>

<svg
	{viewBox}
	fill="currentColor"
	role={label ? 'img' : undefined}
	aria-label={label || undefined}
	aria-hidden={label ? undefined : 'true'}
	class={cn('h-[1em] shrink-0', className)}
>
	{#if variant === 'wordmark'}
		<g transform={wordmark.markTransform}>
			<path fill-rule="evenodd" d={mark.path} />
		</g>
		<path d={wordmark.letters} />
	{:else if variant === 'icon'}
		<path d={icon.path} />
	{:else}
		<path fill-rule="evenodd" d={mark.path} />
	{/if}
</svg>
