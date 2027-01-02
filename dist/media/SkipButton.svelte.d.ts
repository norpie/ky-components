import type { HTMLAttributes } from 'svelte/elements';
import { type Tone } from './tone.js';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** How far it skips. Negative goes back. */
    seconds: number;
    onskip: (seconds: number) => void;
    size?: 'sm' | 'md' | 'lg';
    /** `overlay` is for a button on a picture or a video. */
    tone?: Tone;
    disabled?: boolean;
}
/**
 * A button that skips back or on, with the number of seconds inside its arrow. It needs a
 * `TooltipProvider`, as every `IconButton` does.
 */
declare const SkipButton: import("svelte").Component<Props, {}, "">;
type SkipButton = ReturnType<typeof SkipButton>;
export default SkipButton;
