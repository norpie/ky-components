import type { HTMLInputAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLInputAttributes, 'value' | 'type' | 'min' | 'max' | 'step' | 'disabled' | 'class' | 'children'> {
    /** Follows the thumb while it moves. */
    value?: number;
    min?: number;
    /** At or under `min`, or `NaN` as a video's duration is before it is known, the slider is empty and disabled. */
    max?: number;
    step?: number;
    /** The accessible name. Inside a `Field` the field's label names the slider instead. */
    label?: string;
    /** The value in words, such as "1 minute 5 seconds". */
    valueText?: (value: number) => string;
    /** `ink` is quiet, and `overlay` is for a slider on a picture or a video. */
    tone?: 'accent' | 'ink' | 'overlay';
    disabled?: boolean;
    /** Called with each new value while the slider moves, by a drag or a key. */
    onslide?: (value: number) => void;
    /** Called once at the end of a drag, and for each key. */
    oncommit?: (value: number) => void;
    /** Called when the browser takes a drag away, such as for a scroll. `value` is put back. */
    oncancel?: () => void;
    class?: string;
}
declare const Slider: import("svelte").Component<Props, {}, "value">;
type Slider = ReturnType<typeof Slider>;
export default Slider;
