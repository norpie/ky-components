import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** The pills, such as a `PlayerPill` and a `PlacePill`, in that order. */
    children: Snippet;
    /** Takes the pills away, as for a full-screen player. */
    hidden?: boolean;
}
/**
 * Holds the pills that float at the bottom of the window: one over the other on a phone, side by side
 * where there is room. The pills go while a `SaveBar` shows. Its height is in `--bottom-bar-height` on
 * the root element, so give what scrolls under it that much room at its end, and keep what takes the
 * focus clear of it, on what scrolls:
 * `scroll-padding-bottom: calc(var(--bottom-bar-height, 0px) + 1rem)`.
 */
declare const PillDock: import("svelte").Component<Props, {}, "">;
type PillDock = ReturnType<typeof PillDock>;
export default PillDock;
