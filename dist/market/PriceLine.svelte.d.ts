interface Props {
    /** Oldest first, in the host's smallest unit. */
    prices: bigint[];
    /** All of the line's accessible name, such as what it shows, over how long and from what to what. */
    label: string;
    /** Added to the name when there are no prices. */
    empty?: string;
    class?: string;
}
/**
 * A price's course as a small line, for a table cell or beside a figure. A dashed line marks the
 * first price, so that where the line ends says up or down without its colour.
 */
declare const PriceLine: import("svelte").Component<Props, {}, "">;
type PriceLine = ReturnType<typeof PriceLine>;
export default PriceLine;
