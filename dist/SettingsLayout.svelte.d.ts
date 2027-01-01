import type { Snippet } from 'svelte';
import type { SettingsGroup } from './types.js';
interface Props {
    groups: SettingsGroup[];
    /** The page's heading. Defaults to the active link's label. */
    title?: string;
    /** One sentence under the title. */
    summary?: string;
    /** Opposite the title. */
    actions?: Snippet;
    /**
     * For the address of the settings themselves: a phone shows the heading `listTitle` and the
     * list of pages, while a wide window still shows the rail and a page beside it.
     */
    list?: boolean;
    /** The list's heading on a phone, and the navigation's name. */
    listTitle?: string;
    /** Where a phone's back arrow leads: the address of the list. Without it there is no arrow. */
    backHref?: string;
    backLabel?: string;
    /** No limit on the width, for a page that is a table. */
    wide?: boolean;
    /** `main` for settings outside `AppShell`, which already has a `main`. */
    as?: 'div' | 'main';
    /** The page's sections, with a `SaveBar` last. */
    children: Snippet;
    class?: string;
}
declare const SettingsLayout: import("svelte").Component<Props, {}, "">;
type SettingsLayout = ReturnType<typeof SettingsLayout>;
export default SettingsLayout;
