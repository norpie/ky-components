import type { Snippet } from 'svelte';
import type { Column } from './types.js';
interface Props {
    columns: Column[];
    /** The chart's accessible name. */
    label: string;
    /** At least this many columns from one label to the next. More where labels would touch. */
    labelEvery?: number;
    /** The key of the column that is lit and the others dimmed. */
    hovered?: string | null;
    /** What the tooltip says, instead of each segment's value. */
    tip?: Snippet<[Column]>;
    /**
     * A value as the axis, the tooltip and a screen reader get it. Without it there is no value
     * axis, the bars fill the height, and a screen reader gets only the columns' labels.
     */
    format?: (value: number) => string;
    /** A value on the axis, where that is shorter than `format`. */
    formatAxis?: (value: number) => string;
    /** Shown when there are no columns. */
    empty?: string;
    /** Describes the data to a screen reader, instead of the span and the extremes. */
    summary?: string;
    class?: string;
}
declare const Columns: import("svelte").Component<Props, {}, "hovered">;
type Columns = ReturnType<typeof Columns>;
export default Columns;
