import { type ClassValue } from 'clsx';
/**
 * Joins class values and lets the later utility win.
 *
 * Attribute order does not decide a conflict between two Tailwind utilities — the
 * generated stylesheet's order does. Without this, a caller passing `p-2` to a primitive
 * whose base is `p-4` gets whichever Tailwind happened to emit last.
 */
export declare function cn(...classes: ClassValue[]): string;
