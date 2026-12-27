<script lang="ts" generics="Href extends string | undefined = undefined">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import Spinner from './Spinner.svelte';

	type Variant = 'primary' | 'secondary' | 'ghost' | 'buy' | 'sell' | 'danger' | 'danger-solid';
	type Size = 'md' | 'sm';

	// Generic over `href` because TypeScript can't tell a union's members apart by a prop that was left
	// out, and the event in a plain button's `onclick` would then have no type.
	type Props = {
		/** The label. A long one wraps between words; `class="wrap-anywhere"` breaks inside them too. */
		children: Snippet;
		/**
		 * `danger` is for an action that destroys or overwrites something, and `danger-solid` for the
		 * button that confirms it; `sell` is an order side.
		 */
		variant?: Variant;
		/** `sm` is for dense rows and toolbars. */
		size?: Size;
		/** Renders a link with the button's look, which then takes the attributes of an `<a>`. */
		href?: Href;
		/** A disabled link has no `href`, so it can't be followed or focused. */
		disabled?: boolean | null;
		/**
		 * The action is running: a spinner before the label, and clicks do nothing. The button keeps its
		 * focus, which `disabled` would drop.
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

	// No width and no margin: both are the caller's layout, and baking them in is what
	// forced `.activity-export` and `.modal-actions .ky-button` to undo them.
	// `min-h-fit` lets a label on several lines grow the button, whatever height the caller passes. The
	// padding is small enough that one line still fits in `h-6`.
	const base =
		'inline-flex min-h-fit items-center justify-center rounded-control border border-transparent py-0.25 text-center font-medium transition-colors disabled:opacity-50';

	const sizes: Record<Size, string> = {
		md: 'h-9 px-3 text-sm',
		sm: 'h-7 px-2 text-2xs'
	};

	const looks: Record<Variant, string> = {
		primary: 'bg-accent text-on-accent',
		secondary: 'border-line-strong text-ink',
		ghost: 'text-ink',
		buy: 'bg-green-fill text-on-fill',
		sell: 'bg-red-fill text-on-fill',
		danger: 'bg-danger text-on-danger',
		'danger-solid': 'bg-danger text-on-danger'
	};

	// `enabled:` never matches an `<a>`, so a link has its own half of each pair.
	const toAccent = 'enabled:hover:bg-accent-hover [&[href]]:hover:bg-accent-hover';
	const toSurface = 'enabled:hover:bg-surface-strong [&[href]]:hover:bg-surface-strong';
	const brighter = 'enabled:hover:brightness-110 [&[href]]:hover:brightness-110';
	const hovers: Record<Variant, string> = {
		primary: toAccent,
		secondary: toSurface,
		ghost: toSurface,
		buy: brighter,
		sell: brighter,
		danger: brighter,
		'danger-solid': brighter
	};

	const isLink = $derived(href !== undefined);
	// The native attribute would drop the focus that a busy button keeps.
	const unavailable = $derived(disabled && !busy);
	// Off, but not by the native attribute that `disabled:` and `enabled:` read.
	const off = $derived(
		busy || (isLink && disabled) || ariaDisabled === true || ariaDisabled === 'true'
	);
	const classes = $derived(
		cn(
			base,
			sizes[size],
			looks[variant],
			off ? 'cursor-not-allowed opacity-50' : hovers[variant],
			isLink &&
				'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
			busy && 'gap-2',
			className
		)
	);

	// In the capture phase, so that it also comes before the caller's own handlers. Enter in a form's
	// field arrives here too, as a click on its submit button.
	function ignore(event: Event) {
		event.preventDefault();
		event.stopImmediatePropagation();
	}
</script>

{#snippet spinner()}
	{#if busy}
		<span aria-hidden="true" class="inline-flex">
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
		onclickcapture={busy ? ignore : anchor.onclickcapture}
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
		onclickcapture={busy ? ignore : button.onclickcapture}
	>
		{@render spinner()}{@render children()}
	</button>
{/if}{#if busy !== undefined}
	<span role="status" class="sr-only">{busy ? busyText : ''}</span>
{/if}
