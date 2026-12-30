import type { HTMLAttributes } from 'svelte/elements';
import { type Tone } from './tone.js';
import type { LyricLine } from './types.js';
/** Give it a height; it is at least 48 spacing steps high. */
interface Props extends HTMLAttributes<HTMLDivElement> {
    /**
     * In order of their starts. Without any `start` they are plain text. Keep the same array
     * between ticks of `position`: a new one brings back a reader who has scrolled away.
     */
    lines: LyricLine[];
    position?: number;
    onseek?: (start: number) => void;
    /** On the button that goes back to the current line. */
    backLabel?: string;
    /** The accessible name. */
    label?: string;
    /** `overlay` is for lyrics on a picture or a video. */
    tone?: Tone;
}
/**
 * The words of a song. With times, the current line is kept about a third of the way down and a press
 * on a line seeks to it; scrolling stops the following until the button that appears is pressed or
 * the reader scrolls back to the current line. An empty line is a break. The size of the text is the
 * box's, so `class="text-2xl"` enlarges the lines.
 */
declare const SyncedLyrics: import("svelte").Component<Props, {}, "">;
type SyncedLyrics = ReturnType<typeof SyncedLyrics>;
export default SyncedLyrics;
