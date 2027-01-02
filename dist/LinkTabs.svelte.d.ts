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
    /**
     * Hides the label of every tab that has an icon, which keeps it as its name and shows it in a
     * tooltip. `'narrow'` does so only while the labelled tabs don't fit the strip. Set either
     * way, the app needs a `TooltipProvider` above, as for `IconButton`. Use `'narrow'` rather
     * than switching between `false` and `true` yourself, which loses the keyboard focus.
     */
    iconOnly?: boolean | 'narrow';
    class?: string;
    listClass?: string;
}
declare const LinkTabs: import("svelte").Component<Props, {}, "">;
type LinkTabs = ReturnType<typeof LinkTabs>;
export default LinkTabs;
