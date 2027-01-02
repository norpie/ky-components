import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
/**
 * tailwind-merge decides which group a utility belongs to by looking at the value. A
 * `rounded-*` or `shadow-*` value it does not know matches no group, so
 * `cn('rounded-soft', 'rounded-full')` kept both and stylesheet order decided. The keys below name the values `tokens.css` adds to those
 * scales; colours take any value and font families already merge.
 */
const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            radius: ['control', 'check', 'panel', 'soft', 'bubble'],
            text: ['chat'],
            container: ['chat'],
            shadow: ['panel'],
            ease: ['enter', 'leave', 'move'],
            spacing: ['touch', 'touch-row', 'safe-top', 'safe-right', 'safe-bottom', 'safe-left']
        },
        classGroups: {
            duration: [{ duration: ['instant', 'fast', 'base', 'slow'] }]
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
export function cn(...classes) {
    return twMerge(clsx(classes));
}
