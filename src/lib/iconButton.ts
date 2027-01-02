import { cn } from './cn.js';
import { overlayLook } from './overlayLook.js';

// The `sm` and `md` heights are `Button`'s.
const sizes = {
	sm: {
		height: 'h-[max(--spacing(7),var(--touch-size,0px))]',
		width: 'w-[max(--spacing(7),var(--touch-size,0px))]'
	},
	md: {
		height: 'h-[max(--spacing(9),var(--touch-size,0px))]',
		width: 'w-[max(--spacing(9),var(--touch-size,0px))]'
	},
	lg: {
		height: 'h-[max(--spacing(10),var(--touch-size,0px))]',
		width: 'w-[max(--spacing(10),var(--touch-size,0px))]'
	}
};

const looks = {
	ghost: {
		rest: 'text-ink-muted',
		hover: 'not-disabled:hover:bg-surface-hover not-disabled:hover:text-ink',
		pressed: 'not-disabled:active:bg-surface-active',
		selected: 'bg-accent-soft text-accent-ink',
		off: 'text-ink-faint',
		disabled: 'disabled:text-ink-faint'
	},
	overlay: { ...overlayLook, rest: cn('border', overlayLook.rest) }
};

type Options = {
	active?: boolean;
	showLabel?: boolean;
	size?: 'sm' | 'md' | 'lg';
	/** `overlay` is for a button on a picture or a video. */
	variant?: 'ghost' | 'overlay';
	round?: boolean;
	/** For a link, which `:disabled` never matches. */
	disabled?: boolean | null;
};

export function iconButtonLook(options: Options & { busy?: boolean } = {}) {
	const { active = false, showLabel = false, size = 'lg', disabled = false } = options;
	const { variant = 'ghost', round = false, busy = false } = options;
	const { height, width } = sizes[size];
	const look = looks[variant];
	return cn(
		// `min-w-0` is what keeps a rail button inside the rail. Without it the grid item
		// refuses to size below its own min-content, the `whitespace-nowrap` label sets that
		// min-content, and every button overhangs the rail's right border by the difference.
		'inline-flex',
		height,
		'min-w-0 items-center transition-[color,background-color,border-color,scale] duration-fast',
		round ? 'rounded-full' : 'rounded-control',
		showLabel ? 'w-full justify-start gap-2.5 px-2.5' : [width, 'shrink-0 justify-center'],
		look.rest,
		active && look.selected,
		busy
			? 'cursor-progress'
			: [
					disabled
						? [look.off, 'cursor-not-allowed']
						: [!active && look.hover, look.pressed, 'motion-safe:not-disabled:active:scale-[0.98]'],
					look.disabled,
					'disabled:cursor-not-allowed'
				]
	);
}

/**
 * The rail button's appearance, shared by `IconButton` and by any bits-ui trigger that
 * has to render its own element — the theme menu's, which cannot nest inside a button.
 */
export function iconButtonClass(options: Options = {}) {
	return iconButtonLook(options);
}
