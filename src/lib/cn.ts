import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge decides which group a utility belongs to by looking at the value. A
 * `text-*` value that is not a t-shirt size or a length falls through to the colour group, so
 * `cn('text-micro', 'text-ink-muted')` dropped the size. A `rounded-*` or `shadow-*` value
 * it does not know matched no group, so `cn('rounded-soft', 'rounded-full')` kept both and
 * stylesheet order decided. The theme keys below name the values `styles.css` adds to those
 * scales; colours take any value and font families already merge.
 */
const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			text: ['micro'],
			radius: ['soft'],
			shadow: ['panel']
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
