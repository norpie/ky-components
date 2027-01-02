import type { HTMLAttributes } from 'svelte/elements';
import { type Tone } from './tone.js';
import type { CoverShape } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onplay' | 'oncancel'> {
    title: string;
    sub?: string;
    src?: string | null;
    srcset?: string;
    sizes?: string;
    shape?: CoverShape;
    label?: string;
    /** Seconds left before it starts. The host counts them. */
    seconds?: number;
    /** What `seconds` started from, for the line that runs out. */
    total?: number;
    onplay?: () => void;
    oncancel?: () => void;
    playLabel?: string;
    cancelLabel?: string;
    /** `overlay` is for a card on a picture or a video. */
    tone?: Tone;
}
/**
 * What plays after this, with the seconds left and buttons to start it now or to stay. It counts
 * nothing: give it `seconds` and take it away when they are up.
 */
declare const UpNext: import("svelte").Component<Props, {}, "">;
type UpNext = ReturnType<typeof UpNext>;
export default UpNext;
