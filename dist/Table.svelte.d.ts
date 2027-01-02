import type { Snippet } from 'svelte';
import type { TableColumn } from './types.js';
interface Props {
    /** With `columns`, the body rows. Without it, the whole table. */
    children: Snippet;
    /**
     * The column model. Given one, the table sizes its columns in pixels and renders
     * the header row itself, so the caller supplies only `<tbody>`. An empty list
     * counts as none, for a host whose columns arrive later. A word too long for its column
     * breaks. A cell kept on one line with `whitespace-nowrap` is cut with "…";
     * `class="overflow-visible"` lets it show.
     */
    columns?: TableColumn[];
    /**
     * Widths in pixels, by column key. Bindable, so a host that wants a width to
     * survive a reload has somewhere to read it from and write it back to. Null, as an
     * empty storage entry parses to, counts as no widths.
     */
    widths?: Record<string, number> | null;
    /** The column ordering the rows. The table reports a header press and orders nothing itself. */
    sort?: string | null;
    descending?: boolean;
    onsort?: (key: string) => void;
    /** Whether the header cells carry drag handles. */
    resizable?: boolean;
    /**
     * Names the scroll region. Once the table overflows, the container becomes a
     * focusable region so a keyboard can scroll it, and a focus stop with no name
     * announces as "group".
     */
    label?: string;
    /** Names the `<table>` itself, and the scroll region too when `label` is not given. */
    tableLabel?: string;
    /** The scroll container, for a host that needs to return it to the top. */
    viewport?: HTMLDivElement | null;
    /**
     * Whether the rows on screen answer a question the host has already moved past.
     * A re-sort keeps the old ordering until the response lands, and an ordering that
     * looks settled is read as the answer.
     */
    busy?: boolean;
    /**
     * What the table stands on: the page background (`canvas`), or a dialog or another raised
     * layer (`raised`). The sticky header is painted in that colour.
     */
    surface?: 'raised' | 'canvas';
    /**
     * Lets the table reach past the text around it by the padding of its outer cells, so that its
     * text lines up with the page. Needs that much room beside it.
     */
    bleed?: boolean;
    /**
     * `rows` lays each row out as two lines below `md` and hides the header. Each cell names its
     * place with `phone`.
     */
    phone?: 'rows';
    /**
     * Applied to the scroll container, which is where a height belongs. A sticky
     * header sticks to this element, so it needs a height here to stick to: without
     * one the container never scrolls, the page scrolls instead, and the header
     * leaves with it.
     */
    class?: string;
}
declare const Table: import("svelte").Component<Props, {}, "widths" | "viewport">;
type Table = ReturnType<typeof Table>;
export default Table;
