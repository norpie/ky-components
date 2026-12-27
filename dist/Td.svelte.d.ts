import type { Snippet } from 'svelte';
import type { HTMLTdAttributes } from 'svelte/elements';
/**
 * Extends the cell's own attributes, so `title`, `colspan` and the aria
 * properties pass through. A dense figures column has room for the number and
 * nothing else, and `title` is where the reading behind it goes — its date,
 * its source, the shop it came from. A `Td` that swallowed those would push
 * every caller into wrapping its content in a `<span>` to get one back.
 */
interface Props extends HTMLTdAttributes {
    children?: Snippet;
    align?: 'left' | 'right';
    /** Amounts and quantities: monospaced, tabular figures, right-aligned so decimal
        points line up down the column. */
    numeric?: boolean;
    class?: string;
}
declare const Td: import("svelte").Component<Props, {}, "">;
type Td = ReturnType<typeof Td>;
export default Td;
