export type Variant = 'primary' | 'secondary' | 'ghost' | 'buy' | 'sell' | 'warning' | 'danger' | 'danger-solid' | 'overlay';
export type Size = 'md' | 'sm';
export declare function buttonLook({ variant, size, state }?: {
    variant?: Variant;
    size?: Size;
    state?: 'live' | 'busy' | 'off' | 'disabled';
}): string;
/**
 * The look of a `Button` for an element that renders itself, such as a `<label>` around a file input
 * or a link component of the app's.
 */
export declare function buttonClass({ variant, size, disabled }?: {
    variant?: Variant;
    size?: Size;
    disabled?: boolean | null;
}): string;
