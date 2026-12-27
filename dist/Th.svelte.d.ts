/** Whether the table sizes its columns in pixels, so a cell can be narrower than its text. */
export declare function setSized(sized: () => boolean): void;
export declare function getSized(): () => boolean;
/** What the table stands on. The sticky header matches it. */
export declare function setSurface(surface: () => 'raised' | 'canvas'): void;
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
    class?: string;
}
declare const Th: import("svelte").Component<Props, {}, "">;
type Th = ReturnType<typeof Th>;
export default Th;
