import { type Component } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
type Target = string | ((event: MouseEvent) => void) | null | undefined;
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'aria-label'> {
    /**
     * Where "First page" goes: a URL for a link, or a callback. Without one it is disabled. With
     * `page` and `pages` the control is drawn only when this is passed, even as `null`.
     */
    first?: Target;
    /**
     * Where "Previous page" goes, in the same way. Always drawn with `page` and `pages`; without
     * them, only when passed, even as `null`.
     */
    previous?: Target;
    /** Where "Next page" goes, in the same way. */
    next?: Target;
    /** Disables every control, while a page loads. */
    busy?: boolean;
    /** The current page, from 1. With `pages`, the Pager shows "Page 3 of 12". */
    page?: number;
    /** How many pages there are. With `page`; a single page draws nothing. */
    pages?: number;
    /**
     * How many rows the pages before this one hold. With `limit`, the Pager shows "1 to 11 of 214"
     * and draws its controls as icons; the targets come from `onpage` or `pageHref` in place of
     * `first`, `previous` and `next`.
     */
    offset?: number;
    /** How many rows a page holds. */
    limit?: number;
    /** How many rows there are; `null` while that is not known. A single page draws nothing. */
    total?: number | null;
    /**
     * Goes to the page that starts at `offset`. Also called with the last page when `offset` is past
     * `total`, so set `busy` while `total` still counts the rows of the query before.
     */
    onpage?: (offset: number) => void;
    /**
     * The URL of the page that starts at `offset`, for links in place of buttons. With an offset
     * past the end the Pager doesn't navigate: the app follows a link or redirects.
     */
    pageHref?: (offset: number) => string;
    firstLabel?: string;
    previousLabel?: string;
    nextLabel?: string;
    /** For the control that the `offset` form adds, to the last page. */
    lastLabel?: string;
    /** Accessible name of the navigation. */
    label?: string;
}
declare const Pager: Component<Props, {}, "">;
type Pager = ReturnType<typeof Pager>;
export default Pager;
