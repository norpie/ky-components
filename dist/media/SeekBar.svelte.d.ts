import { type Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import { type Tone } from './tone.js';
import type { Chapter, SeekImages } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'oncancel'> {
    position: number;
    /**
     * Zero, `NaN` or `Infinity`, as before it is known or for a live stream, leaves the bar empty
     * and disabled, and the left clock goes on showing `position`.
     */
    duration: number;
    /** The right clock counts down. A press on it switches. */
    remaining?: boolean;
    /** The speed of playing, which the time left is divided by. */
    rate?: number;
    /** Between the clocks of `layout="below"`, given the time the left one shows. */
    middle?: Snippet<[number]>;
    /** Up to where it is loaded, or the parts that are, as `[start, end]`. */
    buffered?: number | [start: number, end: number][];
    chapters?: Chapter[];
    /** Pictures shown above the pointer. */
    preview?: SeekImages;
    /**
     * A time to show the bubble for, as for a seek made by keys or buttons outside the bar. Leave
     * it out to hide the bubble again.
     */
    previewAt?: number;
    /** What an arrow key moves. A drag is not held to it, and Page Up and Down move a tenth. */
    step?: number;
    /** Where the clocks are. */
    layout?: 'beside' | 'below';
    /** `overlay` is for a bar on a picture or a video. */
    tone?: Tone;
    /** The slider's accessible name. */
    label?: string;
    /** Called with each new time while the thumb moves. */
    onslide?: (seconds: number) => void;
    /** Called once at the end of a drag, and for each key. */
    onseek: (seconds: number) => void;
    /** Called when the browser takes a drag away, such as for a scroll. */
    oncancel?: () => void;
}
/**
 * The time of a film or a track: a slider with the chapters marked on it, and the clocks. While the
 * pointer is over it, or it is dragged or moved by keys, a bubble shows the time there, its chapter
 * and, with `preview`, the picture. It plays nothing: give it `position` and seek on `onseek`. Key it
 * by track, as with `{#key track.id}`, or a drag begun on one track seeks in a longer next one.
 */
declare const SeekBar: import("svelte").Component<Props, {}, "remaining">;
type SeekBar = ReturnType<typeof SeekBar>;
export default SeekBar;
