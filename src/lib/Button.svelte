<script lang="ts" generics="Href extends string | undefined = undefined">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import Spinner from './Spinner.svelte';

	type Variant =
		| 'primary'
		| 'secondary'
		| 'ghost'
		| 'buy'
		| 'sell'
		| 'warning'
		| 'danger'
		| 'danger-solid'
		| 'overlay';
	type Size = 'md' | 'sm';

	// Generic over `href` because TypeScript can't tell a union's members apart by a prop that was left
	// out, and the event in a plain button's `onclick` would then have no type.
	type Props = {
		/** The label. A long one wraps between words; `class="wrap-anywhere"` breaks inside them too. */
		children: Snippet;
		/**
		 * `danger` is for an action that destroys or overwrites something, and `danger-solid` for the
		 * button that confirms it; `sell` is an order side. `overlay` is for a control on a picture or
		 * a video.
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

	// No width and no margin: both are the caller's layout, and baking them in is what
	// forced `.activity-export` and `.modal-actions .ky-button` to undo them.
	// `min-h-fit` lets a label on several lines grow the button, whatever height the caller passes. The
	// padding is small enough that one line still fits in `h-6`.
	const base =
		'inline-flex min-h-fit items-center justify-center rounded-control border border-transparent py-0.25 text-center font-medium transition-[color,background-color,border-color,filter,scale] duration-fast';

	const sizes: Record<Size, string> = {
		md: 'h-[max(--spacing(9),var(--touch-size,0px))] px-3 text-sm',
		sm: 'h-[max(--spacing(7),var(--touch-size,0px))] px-2 text-xs'
	};

	// `enabled:` never matches an `<a>`, so a link has its own half of each pair. `disabled:` is for
	// a `<fieldset disabled>` around the button, which no prop tells of.
	type Look = { rest: string; live: string; off: string; disabled: string };

	const filled = {
		off: 'bg-disabled text-ink-faint',
		disabled: 'disabled:bg-disabled disabled:text-ink-faint'
	};
	const outlined = {
		off: 'border-line bg-transparent text-ink-faint',
		disabled: 'disabled:border-line disabled:bg-transparent disabled:text-ink-faint'
	};
	const brighter = 'enabled:hover:brightness-110 [&[href]]:hover:brightness-110';
	const unlit = 'enabled:active:brightness-100 [&[href]]:active:brightness-100';
	const toSurface =
		'enabled:hover:bg-surface-hover [&[href]]:hover:bg-surface-hover enabled:active:bg-surface-active [&[href]]:active:bg-surface-active';

	const looks: Record<Variant, Look> = {
		primary: {
			rest: 'bg-accent text-on-accent',
			live: 'enabled:hover:bg-accent-hover [&[href]]:hover:bg-accent-hover enabled:active:bg-accent-active [&[href]]:active:bg-accent-active',
			...filled
		},
		secondary: {
			rest: 'border-line-strong bg-surface-raised text-ink',
			live: toSurface,
			...outlined
		},
		ghost: {
			rest: 'text-ink',
			live: toSurface,
			off: 'text-ink-faint',
			disabled: 'disabled:bg-transparent disabled:text-ink-faint'
		},
		buy: {
			rest: 'bg-green-fill text-on-fill',
			live: cn(
				brighter,
				unlit,
				'enabled:active:bg-green-fill-active [&[href]]:active:bg-green-fill-active'
			),
			...filled
		},
		sell: {
			rest: 'bg-red-fill text-on-fill',
			live: cn(
				brighter,
				unlit,
				'enabled:active:bg-red-fill-active [&[href]]:active:bg-red-fill-active'
			),
			...filled
		},
		warning: {
			rest: 'bg-amber-fill text-on-fill',
			live: cn(
				brighter,
				unlit,
				'enabled:active:bg-amber-fill-active [&[href]]:active:bg-amber-fill-active'
			),
			...filled
		},
		danger: {
			rest: 'border-red/45 text-red',
			live: 'enabled:hover:border-red [&[href]]:hover:border-red enabled:hover:bg-red/9 [&[href]]:hover:bg-red/9 enabled:active:bg-red/20 [&[href]]:active:bg-red/20',
			...outlined
		},
		'danger-solid': {
			rest: 'bg-danger text-on-danger',
			live: cn(
				brighter,
				unlit,
				'enabled:active:bg-danger-active [&[href]]:active:bg-danger-active'
			),
			...filled
		},
		// The focus ring is drawn in `on-overlay`, since the accent can vanish on a picture.
		overlay: {
			rest: 'border-on-overlay/40 bg-overlay-strong text-on-overlay focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-on-overlay',
			live: 'enabled:hover:bg-[color-mix(in_srgb,var(--color-on-overlay)_15%,var(--color-overlay-strong))] [&[href]]:hover:bg-[color-mix(in_srgb,var(--color-on-overlay)_15%,var(--color-overlay-strong))] enabled:active:bg-[color-mix(in_srgb,var(--color-on-overlay)_28%,var(--color-overlay-strong))] [&[href]]:active:bg-[color-mix(in_srgb,var(--color-on-overlay)_28%,var(--color-overlay-strong))]',
			off: 'text-on-overlay/50',
			disabled: 'disabled:bg-overlay-strong disabled:text-on-overlay/50'
		}
	};

	const press =
		'enabled:motion-safe:active:scale-[0.98] [&[href]]:motion-safe:active:scale-[0.98] disabled:cursor-not-allowed';
	// The label stays in place, unseen, so that the width holds and the name is still read. Forced
	// colours paint the text whatever its fill, so it shows there in place of the spinner.
	const waiting =
		'relative cursor-progress not-forced-colors:[-webkit-text-fill-color:transparent] not-forced-colors:[&>:not([data-spinner])]:opacity-0';

	const isLink = $derived(href !== undefined);
	// The native attribute would drop the focus that a busy button keeps.
	const unavailable = $derived(disabled && !busy);
	const off = $derived(disabled || ariaDisabled === true || ariaDisabled === 'true');
	const classes = $derived.by(() => {
		const look = looks[variant];
		return cn(
			base,
			sizes[size],
			isLink &&
				'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
			look.rest,
			busy
				? waiting
				: off
					? // `disabled:` outlasts a caller's own colours, which would look enabled.
						[look.off, disabled && !isLink && look.disabled, 'cursor-not-allowed']
					: [look.live, press, look.disabled],
			className
		);
	});

	// In the capture phase, so that it also comes before the caller's own handlers. Enter in a form's
	// field arrives here too, as a click on its submit button.
	function ignore(event: Event) {
		event.preventDefault();
		event.stopImmediatePropagation();
	}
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
