import { cn } from './cn.js';

/**
 * The rail button's appearance, shared by `IconButton` and by any bits-ui trigger that
 * has to render its own element — the theme menu's, which cannot nest inside a button.
 */
export function iconButtonClass(options: { active?: boolean; showLabel?: boolean } = {}) {
	const { active = false, showLabel = false } = options;
	return cn(
		// `min-w-0` is what keeps a rail button inside the rail. Without it the grid item
		// refuses to size below its own min-content, the `whitespace-nowrap` label sets that
		// min-content, and every button overhangs the rail's right border by the difference.
		'inline-flex h-10 min-w-0 items-center rounded-control text-ink-muted transition-colors not-disabled:hover:bg-surface-strong not-disabled:hover:text-ink disabled:opacity-40',
		showLabel ? 'w-full justify-start gap-2.5 px-2.5' : 'w-10 justify-center',
		active && 'bg-purple-soft text-purple-ink'
	);
}
