import type { Snippet } from 'svelte';
interface Props {
    /** What is typed in the search field. */
    search?: string;
    /**
     * The search field's accessible name, such as "Search items", and its placeholder unless
     * `searchPlaceholder` is set. Without it there is no search field.
     */
    searchLabel?: string;
    /**
     * Shown in the empty search field. By default `searchLabel`; give a short one where the name
     * doesn't fit a phone.
     */
    searchPlaceholder?: string;
    /**
     * After the search field. Under `md` they are in a sheet that a button opens. Bind their
     * values, since they are drawn anew each time it opens. A `Select` whose value is `''` is drawn
     * as not filtering.
     */
    filters?: Snippet;
    /** At the right: a period, a sort order. Under `md` it is in the sheet, after the filters. */
    order?: Snippet;
    /** How many filters are set, shown on the button under `md`. */
    filterCount?: number;
    /** The button's label under `md`, and the sheet's title. */
    filterLabel?: string;
    /**
     * How many there are, such as "214 items". It is announced when it changes. A string is also
     * shown in the sheet.
     */
    count?: string | Snippet;
    /** Of the button at the sheet's foot, which closes it. */
    doneLabel?: string;
    /** Of the sheet's close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
    /** Whether Back closes the sheet. */
    history?: boolean;
    class?: string;
}
declare const Toolbar: import("svelte").Component<Props, {}, "search">;
type Toolbar = ReturnType<typeof Toolbar>;
export default Toolbar;
