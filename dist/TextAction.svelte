<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { waiting, whileBusy } from './busy.js';
	import { cn } from './cn.js';
	import Spinner from './Spinner.svelte';

	interface Props extends HTMLButtonAttributes {
		children: Snippet;
		/**
		 * `accent` is the link colour. `danger` is an action in plain ink that turns red under
		 * the pointer, so it reads as available on its own and stays quieter than the accent
		 * next to it. Use it for a destructive or cancelling action, alone or beside siblings.
		 */
		tone?: 'accent' | 'danger';
		/**
		 * The action is running: a spinner takes the label's place, and clicks do nothing. The button
		 * keeps its focus, which `disabled` would drop.
		 */
		busy?: boolean;
		/**
		 * Announced while busy. Pass `busy` from the start, as `false`, so that the region that
		 * announces it is already there.
		 */
		busyText?: string;
	}

	let {
		children,
		tone = 'accent',
		type = 'button',
		busy,
		busyText = 'Working…',
		disabled,
		class: className,
		onclickcapture,
		'aria-disabled': ariaDisabled,
		...rest
	}: Props = $props();

	const oncapture = whileBusy(
		() => busy,
		() => onclickcapture
	);

	const tones = {
		accent: {
			rest: 'text-link',
			live: 'underline-offset-2 enabled:hover:underline enabled:active:text-[color-mix(in_srgb,var(--color-link)_70%,var(--color-ink))]'
		},
		danger: {
			rest: 'text-ink',
			live: 'enabled:hover:text-red enabled:active:text-[color-mix(in_srgb,var(--color-red)_70%,var(--color-ink))]'
		}
	};
</script>

{#snippet button()}
	<button
		{type}
		disabled={disabled && !busy}
		aria-disabled={busy ? 'true' : ariaDisabled}
		class={cn(
			'min-h-[var(--touch-size,auto)] rounded-control py-0.75 text-sm transition-[color] duration-fast',
			tones[tone].rest,
			busy ? waiting : [tones[tone].live, 'disabled:text-ink-faint'],
			className
		)}
		{...rest}
		onclickcapture={oncapture}
	>
		{#if busy}
			<span
				data-spinner
				aria-hidden="true"
				class="absolute inset-0 flex items-center justify-center forced-colors:hidden"
			>
				<Spinner class="border-current/40 border-t-current" />
			</span>
		{/if}{@render children()}
	</button>
{/snippet}

<!-- No space between the two: it would show after an action inside a sentence. -->
{@render button()}{#if busy !== undefined}
	<span role="status" class="sr-only top-0 left-0">{busy ? busyText : ''}</span>
{/if}
