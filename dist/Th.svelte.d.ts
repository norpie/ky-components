/** Whether the table sizes its columns in pixels, so a cell can be narrower than its text. */
export declare function setSized(sized: () => boolean): void;
export declare function getSized(): () => boolean;
/** What the table stands on. The sticky header matches it. */
export declare function setSurface(surface: () => 'raised' | 'canvas'): void;
/** Whether the table lays its rows out as two lines below `md`. */
export declare function setRows(rows: () => boolean): void;
export declare function getRows(): () => boolean;
/** Where a cell goes in that form. */
export type PhoneCell = 'title' | 'detail' | 'value' | 'note' | 'action';
/** A cell's classes below `md` in such a table. */
export declare function phoneCell(phone: PhoneCell | undefined, colspan: number): string;
/**
 * A cell's padding, wider at the table's edges. Through variables, since a `first:pl-3` would win
 * over a caller's `p-0`. The last column has it too: a vertical scrollbar lands on that edge, and
 * an overlay one paints over the digits rather than taking width from them.
 */
export declare const padding = "py-1.5 pr-(--cell-end) pl-(--cell-start) [--cell-end:--spacing(2)] [--cell-start:--spacing(2)] first:[--cell-start:--spacing(3)] last:[--cell-end:--spacing(3)]";
/**
 * Cuts a body cell's text in such a table. The margin, as wide as the cell's own padding, keeps a
 * focus outline whole at an edge without padding.
 */
export declare const cut = "overflow-clip text-ellipsis [overflow-clip-margin:content-box_--spacing(2)]";
import type { Snippet } from 'svelte';
import type { HTMLThAttributes } from 'svelte/elements';
/** Extends the cell's own attributes, for the same reason `Td` does. */
interface Props extends HTMLThAttributes {
    children?: Snippet;
    /** Set per column: `right` for a column of figures, matched by the `align` of its `Td`s. */
    align?: 'left' | 'right';
    /** `row` makes a row header: drawn like a `Td` in plain ink, not sticky. */
    scope?: HTMLThAttributes['scope'];
    /** A row header's place in a table with `phone="rows"`, as on a `Td`. */
    phone?: PhoneCell;
    class?: string;
}
declare const Th: import("svelte").Component<Props, {}, "">;
type Th = ReturnType<typeof Th>;
export default Th;
