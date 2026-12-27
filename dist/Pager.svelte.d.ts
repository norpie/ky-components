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
    firstLabel?: string;
    previousLabel?: string;
    nextLabel?: string;
    /** Accessible name of the navigation. */
    label?: string;
}
declare const Pager: import("svelte").Component<Props, {}, "">;
type Pager = ReturnType<typeof Pager>;
export default Pager;
