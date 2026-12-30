import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { CoverShape } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onclick'> {
    title: string;
    /** The picture and its frame, as `Cover` takes them. */
    src?: string | null;
    srcset?: string;
    sizes?: string;
    shape?: CoverShape;
    covers?: string[];
    fit?: 'cover' | 'contain';
    loading?: 'lazy' | 'eager';
    /** A line under the title, or several. Each is cut off at one line. */
    sub?: string | string[];
    /** How many lines the title may take before it is cut off. */
    titleLines?: 1 | 2;
    /** Read out after the rest, not shown. */
    note?: string;
    /** Where the card goes. Without this or `onclick` it is not a link. */
    href?: string;
    onclick?: (event: MouseEvent) => void;
    /** How far through, from 0 to 1. Zero draws nothing. */
    progress?: number;
    /** Draws a tick on the picture. */
    done?: boolean;
    doneLabel?: string;
    /** A number on the picture, such as episodes left. Zero draws nothing, and `done` replaces it. */
    count?: number;
    /** What is counted: "3 unwatched". */
    countLabel?: string;
    /** A word over the dimmed picture, such as "Missing". */
    badge?: string;
    badgeTone?: 'neutral' | 'good' | 'warning' | 'bad';
    /** A short text on the picture's top left, which stays as it is. */
    tag?: string;
    /** The one that is open or playing: ringed, and marked `aria-current`. */
    current?: boolean;
    /** Beside the title, outside the link, such as an `IconButton` that opens a menu. */
    menu?: Snippet;
}
/**
 * A cover with a title under it, as one link. It has no width of its own: a `Shelf`, a `VirtualGrid`
 * or the host's grid gives it one.
 */
declare const MediaCard: import("svelte").Component<Props, {}, "">;
type MediaCard = ReturnType<typeof MediaCard>;
export default MediaCard;
