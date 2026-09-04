import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge decides which group a utility belongs to by looking at the value, and for
 * `text-*` it recognises a font size only if the value is a t-shirt size or an explicit
 * length. `--text-micro` is neither, so `text-micro` fell through to the colour group — and
 * `cn('text-micro', 'text-ink-muted')` dropped the size, because the two looked like two
 * colours. Every size in `styles.css` is declared here so the classifier and the theme agree.
 *
 * The other repointed scales need no entry: `--radius-soft` and `--shadow-panel` match no
 * group at all, and an unrecognised utility is passed through rather than dropped.
 */
const twMerge = extendTailwindMerge({
	extend: {
		classGroups: {
			'font-size': [
				{
					text: ['micro', '2xs', 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl']
				}
			]
		}
	}
});

/**
 * Joins class values and lets the later utility win.
 *
 * Attribute order does not decide a conflict between two Tailwind utilities — the
 * generated stylesheet's order does. Without this, a caller passing `p-2` to a primitive
 * whose base is `p-4` gets whichever Tailwind happened to emit last.
 */
export function cn(...classes: ClassValue[]): string {
	return twMerge(clsx(classes));
}
