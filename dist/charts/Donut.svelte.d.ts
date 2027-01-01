import type { Snippet } from 'svelte';
import type { Slice } from './types.js';
interface Props {
    /** Coloured in this order unless a slice says its `colour`. */
    slices: Slice[];
    /** The chart's accessible name. */
    label: string;
    /** Drawn in the hole, such as a total. */
    centre?: Snippet;
    /**
     * The id of the slice that is lit and the others dimmed. Bind it to light the same one in a
     * legend beside the chart.
     */
    hovered?: string | null;
    /** What the tooltip says, instead of the label, value and share. */
    tip?: Snippet<[Slice]>;
    /**
     * A value as the tooltip and a screen reader get it. Without it a screen reader gets only the
     * shares, and there is no tooltip but `tip`.
     */
    format?: (value: number) => string;
    /** Said by a screen reader when no slice is above zero. */
    empty?: string;
    /** Describes the data to a screen reader, instead of every slice's value and share. */
    summary?: string;
    class?: string;
}
declare const Donut: import("svelte").Component<Props, {}, "hovered">;
type Donut = ReturnType<typeof Donut>;
export default Donut;
