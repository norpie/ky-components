import type { HTMLAttributes } from 'svelte/elements';
import { type Tone } from './tone.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    /** From 0 to 1. */
    value?: number;
    muted?: boolean;
    /** Called with each new volume, during a drag too. */
    onchange?: (value: number) => void;
    onmute?: (muted: boolean) => void;
    /** The slider's accessible name. */
    label?: string;
    /** `overlay` is for a control on a picture or a video. */
    tone?: Tone;
}
/**
 * A speaker button that mutes, and a slider. Moving the slider ends the mute. It needs a
 * `TooltipProvider`, as every `IconButton` does.
 */
declare const VolumeControl: import("svelte").Component<Props, {}, "value" | "muted">;
type VolumeControl = ReturnType<typeof VolumeControl>;
export default VolumeControl;
