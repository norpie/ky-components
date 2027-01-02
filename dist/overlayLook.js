/**
 * The colours of a control on a picture or a video, for `Button` and `IconButton`. The focus ring is
 * `on-overlay`, since the accent can vanish on a picture.
 */
export const overlayLook = {
    rest: 'border-on-overlay/40 bg-overlay-strong text-on-overlay focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-on-overlay',
    hover: 'enabled:hover:bg-[color-mix(in_srgb,var(--color-on-overlay)_15%,var(--color-overlay-strong))] [&:is([href],label)]:hover:bg-[color-mix(in_srgb,var(--color-on-overlay)_15%,var(--color-overlay-strong))]',
    pressed: 'enabled:active:bg-[color-mix(in_srgb,var(--color-on-overlay)_28%,var(--color-overlay-strong))] [&:is([href],label)]:active:bg-[color-mix(in_srgb,var(--color-on-overlay)_28%,var(--color-overlay-strong))]',
    /** A toggle that is on. */
    selected: 'bg-[color-mix(in_srgb,var(--color-on-overlay)_28%,var(--color-overlay-strong))]',
    off: 'text-on-overlay/50',
    disabled: 'disabled:bg-overlay-strong disabled:text-on-overlay/50'
};
