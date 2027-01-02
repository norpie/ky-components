<script lang="ts" generics="Href extends string | undefined = undefined">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { whileBusy } from './busy.js';
	import { buttonLook, type Size, type Variant } from './button.js';
	import { cn } from './cn.js';
	import Spinner from './Spinner.svelte';

	// Generic over `href` because TypeScript can't tell a union's members apart by a prop that was left
	// out, and the event in a plain button's `onclick` would then have no type.
	type Props = {
		/** The label. A long one wraps between words; `class="wrap-anywhere"` breaks inside them too. */
		children: Snippet;
		/**
		 * `danger` is for an action that destroys or overwrites something, and `danger-solid` for the
		 * button that confirms it; `sell` is an order side. `overlay` is for a control on a picture or
		 * a video. `ghost` shows no edge, so under text its label starts further in: `-ml-3.25` lines it
		 * up, and `-ml-2.25` at size `sm`.
		 */
		variant?: Variant;
		/** `sm` is for dense rows and toolbars. */
		size?: Size;
		/** Renders a link with the button's look, which then takes the attributes of an `<a>`. */
		href?: Href;
		/** A disabled link has no `href`, so it can't be followed or focused. */
		disabled?: boolean | null;
		/**
		 * The action is running: a spinner takes the label's place, the button keeps its width and
		 * colour, and clicks do nothing. It keeps its focus too, which `disabled` would drop.
		 */
		busy?: boolean;
		/**
		 * Announced while busy. Pass `busy` from the start, as `false`, so that the region that announces
		 * it is already there.
		 */
		busyText?: string;
	} & (Href extends string ? HTMLAnchorAttributes : HTMLButtonAttributes);

	let {
		children,
		variant = 'secondary',
		size = 'md',
		href,
		disabled,
		busy,
		busyText = 'Working…',
		type,
		class: className,
		'aria-disabled': ariaDisabled,
		...rest
	}: Props = $props();

	const isLink = $derived(href !== undefined);
	const oncapture = whileBusy(
		() => busy,
		() => (rest as unknown as HTMLButtonAttributes).onclickcapture
	);
	// The native attribute would drop the focus that a busy button keeps.
	const unavailable = $derived(disabled && !busy);
	const off = $derived(disabled || ariaDisabled === true || ariaDisabled === 'true');
	const classes = $derived(
		cn(
			buttonLook({
				variant,
				size,
				state: busy ? 'busy' : !off ? 'live' : disabled && !isLink ? 'disabled' : 'off'
			}),
			className
		)
	);
</script>

{#snippet spinner()}
	{#if busy}
		<span
			data-spinner
			aria-hidden="true"
			class="absolute inset-0 flex items-center justify-center forced-colors:hidden"
		>
			<Spinner class="border-current/40 border-t-current" />
		</span>
	{/if}
{/snippet}

{#if isLink}
	{@const anchor = rest as unknown as HTMLAnchorAttributes}
	<a
		{type}
		{...anchor}
		href={unavailable ? undefined : href}
		role={unavailable ? 'link' : anchor.role}
		aria-disabled={busy || unavailable ? 'true' : ariaDisabled}
		onclick={unavailable ? undefined : anchor.onclick}
		onclickcapture={oncapture}
		class={classes}
	>
		{@render spinner()}{@render children()}
	</a>
{:else}
	{@const button = rest as unknown as HTMLButtonAttributes}
	<button
		type={(type ?? 'button') as HTMLButtonAttributes['type']}
		disabled={unavailable}
		aria-disabled={busy ? 'true' : ariaDisabled}
		class={classes}
		{...button}
		onclickcapture={oncapture}
	>
		{@render spinner()}{@render children()}
	</button>
{/if}{#if busy !== undefined}
	<span role="status" class="sr-only top-0 left-0">{busy ? busyText : ''}</span>
{/if}
