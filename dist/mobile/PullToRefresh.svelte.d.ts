import { type Snippet } from 'svelte';
interface Props {
    /**
     * Fetches anew. The indicator stays until the promise settles. One that rejects shows as a
     * failure and is not passed on, so tell the reader why here, as with a toast.
     */
    refresh: () => Promise<unknown>;
    /**
     * Whether a refresh is under way. Set it to show one that was started some other way: the end of
     * that one is not announced, since how it went is not known here.
     */
    refreshing?: boolean;
    /** Leaves every touch to the browser. */
    disabled?: boolean;
    /** Announced while a refresh is under way. */
    refreshingLabel?: string;
    /** Announced when a pull or `start` has refreshed. */
    doneLabel?: string;
    /** Announced when `refresh` has failed. */
    failedLabel?: string;
    /** The content that is pulled on. */
    children: Snippet;
    class?: string;
}
declare const PullToRefresh: import("svelte").Component<Props, {
    start: () => Promise<void>;
}, "refreshing">;
type PullToRefresh = ReturnType<typeof PullToRefresh>;
export default PullToRefresh;
