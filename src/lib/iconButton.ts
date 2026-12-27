import { cn } from './cn.js';

// The `sm` and `md` heights are `Button`'s.
const sizes = {
	sm: { height: 'h-7', width: 'w-7' },
	md: { height: 'h-9', width: 'w-9' },
	lg: { height: 'h-10', width: 'w-10' }
};

/**
 * The rail button's appearance, shared by `IconButton` and by any bits-ui trigger that
 * has to render its own element — the theme menu's, which cannot nest inside a button.
 */
export function iconButtonClass(
	options: {
		active?: boolean;
		showLabel?: boolean;
		size?: 'sm' | 'md' | 'lg';
		/** For a link, which `:disabled` never matches. */
		disabled?: boolean;
	} = {}
) {
	const { active = false, showLabel = false, size = 'lg', disabled = false } = options;
	const { height, width } = sizes[size];
	return cn(
		// `min-w-0` is what keeps a rail button inside the rail. Without it the grid item
		// refuses to size below its own min-content, the `whitespace-nowrap` label sets that
		// min-content, and every button overhangs the rail's right border by the difference.
		'inline-flex',
		height,
		'min-w-0 items-center rounded-control text-ink-muted transition-colors',
		disabled
			? 'cursor-not-allowed opacity-40'
			: 'not-disabled:hover:bg-surface-strong not-disabled:hover:text-ink',
		'disabled:opacity-40',
		showLabel ? 'w-full justify-start gap-2.5 px-2.5' : [width, 'justify-center'],
		active && 'bg-accent-soft text-accent-ink'
	);
}
