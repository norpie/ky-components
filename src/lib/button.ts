import { waiting } from './busy.js';
import { cn } from './cn.js';
import { overlayLook } from './overlayLook.js';

export type Variant =
	| 'primary'
	| 'secondary'
	| 'ghost'
	| 'buy'
	| 'sell'
	| 'warning'
	| 'danger'
	| 'danger-solid'
	| 'overlay';
export type Size = 'md' | 'sm';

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

// `enabled:` never matches an `<a>` or a `<label>`, so those have their own half of each pair.
// `disabled:` is for a `<fieldset disabled>` around the button, which no prop tells of.
type Look = { rest: string; live: string; off: string; disabled: string };

const filled = {
	off: 'bg-disabled text-ink-faint',
	disabled: 'disabled:bg-disabled disabled:text-ink-faint'
};
const outlined = {
	off: 'border-line bg-transparent text-ink-faint',
	disabled: 'disabled:border-line disabled:bg-transparent disabled:text-ink-faint'
};
const brighter = 'enabled:hover:brightness-110 [&:is([href],label)]:hover:brightness-110';
const unlit = 'enabled:active:brightness-100 [&:is([href],label)]:active:brightness-100';
const toSurface =
	'enabled:hover:bg-surface-hover [&:is([href],label)]:hover:bg-surface-hover enabled:active:bg-surface-active [&:is([href],label)]:active:bg-surface-active';

const looks: Record<Variant, Look> = {
	primary: {
		rest: 'bg-accent text-on-accent',
		live: 'enabled:hover:bg-accent-hover [&:is([href],label)]:hover:bg-accent-hover enabled:active:bg-accent-active [&:is([href],label)]:active:bg-accent-active',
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
			'enabled:active:bg-green-fill-active [&:is([href],label)]:active:bg-green-fill-active'
		),
		...filled
	},
	sell: {
		rest: 'bg-red-fill text-on-fill',
		live: cn(
			brighter,
			unlit,
			'enabled:active:bg-red-fill-active [&:is([href],label)]:active:bg-red-fill-active'
		),
		...filled
	},
	warning: {
		rest: 'bg-amber-fill text-on-fill',
		live: cn(
			brighter,
			unlit,
			'enabled:active:bg-amber-fill-active [&:is([href],label)]:active:bg-amber-fill-active'
		),
		...filled
	},
	danger: {
		rest: 'border-red/45 text-red',
		live: 'enabled:hover:border-red [&:is([href],label)]:hover:border-red enabled:hover:bg-red/9 [&:is([href],label)]:hover:bg-red/9 enabled:active:bg-red/17 [&:is([href],label)]:active:bg-red/17',
		...outlined
	},
	'danger-solid': {
		rest: 'bg-danger text-on-danger',
		live: cn(
			brighter,
			unlit,
			'enabled:active:bg-danger-active [&:is([href],label)]:active:bg-danger-active'
		),
		...filled
	},
	overlay: {
		rest: overlayLook.rest,
		live: cn(overlayLook.hover, overlayLook.pressed),
		off: overlayLook.off,
		disabled: overlayLook.disabled
	}
};

const press =
	'enabled:motion-safe:active:scale-[0.98] [&:is([href],label)]:motion-safe:active:scale-[0.98] disabled:cursor-not-allowed';

export function buttonLook({
	variant = 'secondary',
	size = 'md',
	state = 'live'
}: { variant?: Variant; size?: Size; state?: 'live' | 'busy' | 'off' | 'disabled' } = {}) {
	const look = looks[variant];
	return cn(
		base,
		sizes[size],
		look.rest,
		state === 'busy'
			? waiting
			: state === 'live'
				? [look.live, press, look.disabled]
				: // `disabled:` outlasts a caller's own colours, which would look enabled.
					[look.off, state === 'disabled' && look.disabled, 'cursor-not-allowed']
	);
}

/**
 * The look of a `Button` for an element that renders itself, such as a `<label>` around a file input
 * or a link component of the app's.
 */
export function buttonClass({
	variant,
	size,
	disabled
}: { variant?: Variant; size?: Size; disabled?: boolean | null } = {}) {
	return cn(
		buttonLook({ variant, size, state: disabled ? 'disabled' : 'live' }),
		!disabled && 'cursor-pointer',
		// The ring for what is focused inside the element, such as a hidden file input.
		'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus',
		variant === 'overlay' &&
			'has-[:focus-visible]:outline-offset-0 has-[:focus-visible]:outline-on-overlay'
	);
}
