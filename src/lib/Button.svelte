<script lang="ts" generics="Href extends string | undefined = undefined">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	type Variant = 'primary' | 'secondary' | 'ghost' | 'buy' | 'sell' | 'danger';
	type Size = 'md' | 'sm';

	// Generic over `href` because TypeScript can't tell a union's members apart by a prop that was left
	// out, and the event in a plain button's `onclick` would then have no type.
	type Props = {
		/** The label. A long one wraps between words; `class="wrap-anywhere"` breaks inside them too. */
		children: Snippet;
		/** `danger` is for an action that destroys or overwrites something; `sell` is an order side. */
		variant?: Variant;
		/** `sm` is for dense rows and toolbars. */
		size?: Size;
		/** Renders a link with the button's look, which then takes the attributes of an `<a>`. */
		href?: Href;
		/** A disabled link has no `href`, so it can't be followed or focused. */
		disabled?: boolean | null;
	} & (Href extends string ? HTMLAnchorAttributes : HTMLButtonAttributes);

	let {
		children,
		variant = 'secondary',
		size = 'md',
		href,
		disabled,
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

	const redFill = 'bg-red-fill text-white';
	const looks: Record<Variant, string> = {
		primary: 'bg-purple text-white',
		secondary: 'border-line-strong text-ink',
		ghost: 'text-ink',
		buy: 'bg-green-fill text-white',
		sell: redFill,
		danger: redFill
	};

	// `enabled:` never matches an `<a>`, so a link has its own half of each pair.
	const toPurple = 'enabled:hover:bg-purple-hover [&[href]]:hover:bg-purple-hover';
	const toSurface = 'enabled:hover:bg-surface-strong [&[href]]:hover:bg-surface-strong';
	const brighter = 'enabled:hover:brightness-110 [&[href]]:hover:brightness-110';
	const hovers: Record<Variant, string> = {
		primary: toPurple,
		secondary: toSurface,
		ghost: toSurface,
		buy: brighter,
		sell: brighter,
		danger: brighter
	};

	const isLink = $derived(href !== undefined);
	// Off, but not by the native attribute that `disabled:` and `enabled:` read.
	const off = $derived((isLink && disabled) || ariaDisabled === true || ariaDisabled === 'true');
	const classes = $derived(
		cn(
			base,
			sizes[size],
			looks[variant],
			off ? 'cursor-not-allowed opacity-50' : hovers[variant],
			isLink &&
				'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple',
			className
		)
	);
</script>

{#if isLink}
	{@const anchor = rest as unknown as HTMLAnchorAttributes}
	<a
		{type}
		{...anchor}
		href={disabled ? undefined : href}
		role={disabled ? 'link' : anchor.role}
		aria-disabled={disabled ? 'true' : ariaDisabled}
		onclick={disabled ? undefined : anchor.onclick}
		class={classes}
	>
		{@render children()}
	</a>
{:else}
	{@const button = rest as unknown as HTMLButtonAttributes}
	<button
		type={(type ?? 'button') as HTMLButtonAttributes['type']}
		{disabled}
		aria-disabled={ariaDisabled}
		class={classes}
		{...button}
	>
		{@render children()}
	</button>
{/if}
