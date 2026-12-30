import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title: string;
    /** A line under the title, such as who made it. */
    sub?: string;
    /** What went wrong, in place of `sub`. A screen reader announces it, and `tint` is left out. */
    error?: string;
    src?: string | null;
    srcset?: string;
    sizes?: string;
    /** Where the title and picture go, such as the player's page. */
    href?: string;
    /** Without `href`: what a press on the title and picture does, such as opening the player. */
    onopen?: () => void;
    /** Which of Play and Pause the button offers. */
    playing?: boolean;
    /** Without this there is no play button. */
    onplaypause?: () => void;
    /** Without this there is no button for the next one. */
    onnext?: () => void;
    /** After the play button, such as a `SkipButton` of size `md` for a book. */
    actions?: Snippet;
    /** How far through, from 0 to 1, drawn as a line along the bottom. */
    progress?: number;
    /**
     * A CSS colour that the pill takes on, such as the picture's main one. Only its hue is used,
     * at a lightness that keeps the text readable.
     */
    tint?: string;
    /** The accessible name. */
    label?: string;
}
/**
 * What is playing, as a pill: the picture, the title, and buttons to pause and go on. In a `PillDock`
 * it takes the dock's width for it. Without `onplaypause`, `onnext` and `actions` it is one link. The
 * buttons need a `TooltipProvider`, as every `IconButton` does.
 */
declare const PlayerPill: import("svelte").Component<Props, {}, "">;
type PlayerPill = ReturnType<typeof PlayerPill>;
export default PlayerPill;
