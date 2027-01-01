import type { LinkTabItem } from './types.js';
interface Props {
    items: LinkTabItem[];
    /**
     * The `href` of the page that is open. The app decides which that is, since a tab can cover
     * the pages under it.
     */
    current?: string;
    /** The accessible name of the navigation. */
    label: string;
    class?: string;
    listClass?: string;
}
declare const LinkTabs: import("svelte").Component<Props, {}, "">;
type LinkTabs = ReturnType<typeof LinkTabs>;
export default LinkTabs;
