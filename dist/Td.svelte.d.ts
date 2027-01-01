import type { Snippet } from 'svelte';
import type { HTMLTdAttributes } from 'svelte/elements';
import { type PhoneCell } from './Th.svelte';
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
    /**
     * The cell's place below `md` in a table with `phone="rows"`, where a row is two lines:
     * `title` and `value` above, `detail` and `note` below, `action` beside both. A cell without
     * it is hidden there, unless it spans columns.
     */
    phone?: PhoneCell;
    /** A muted word before the content, only in that form: what the hidden header said. */
    before?: string;
    /** The same, after the content. */
    after?: string;
    /**
     * In that form the text is sans and has the size of its place. To change these below `md`, put
     * the prefix on the class: `max-md:font-mono`.
     */
    class?: string;
}
declare const Td: import("svelte").Component<Props, {}, "">;
type Td = ReturnType<typeof Td>;
export default Td;
