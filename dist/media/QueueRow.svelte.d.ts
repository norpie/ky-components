import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import { type Tone } from './tone.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onplay'> {
    title: string;
    /** A line under the title, such as who made it. */
    sub?: string;
    src?: string | null;
    srcset?: string;
    sizes?: string;
    duration?: number;
    /** The one that is loaded: marked, and `aria-current`. */
    current?: boolean;
    /** Moves the mark on the current one. */
    playing?: boolean;
    onplay?: () => void;
    /** In place of a button, a link. */
    href?: string;
    /** At the end of the row, outside what plays it, such as an `IconButton` that opens a menu. */
    actions?: Snippet;
    /** `overlay` is for a row on a picture or a video. */
    tone?: Tone;
}
/**
 * One entry of a queue or a track list: its picture, title and length, and what can be done with it.
 * Put it in an `<li>` of your own list. `aria-describedby` goes on the button or link, for a list's
 * keyboard hint; other attributes stay on the row.
 */
declare const QueueRow: import("svelte").Component<Props, {}, "">;
type QueueRow = ReturnType<typeof QueueRow>;
export default QueueRow;
