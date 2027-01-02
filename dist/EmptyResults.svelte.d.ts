import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
    /** What was looked for, in the plural: "items". */
    what: string;
    /** The text searched for. Without one the title speaks of the filters. */
    query?: string;
    /** What narrows the search: "Only items in stock are searched." */
    narrowed?: string;
    /** Shows a button that clears the search, when there is a `query`. */
    onclearquery?: () => void;
    /** Shows a button that clears the filters. */
    onclearfilters?: () => void;
    clearQueryLabel?: string;
    clearFiltersLabel?: string;
    /** The title's heading level. */
    as?: 'h2' | 'h3' | 'h4';
}
declare const EmptyResults: import("svelte").Component<Props, {}, "">;
type EmptyResults = ReturnType<typeof EmptyResults>;
export default EmptyResults;
