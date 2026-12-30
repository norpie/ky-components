import { Tabs } from 'bits-ui';
import type { Snippet } from 'svelte';
import type { TabItem } from './types.js';
interface Props {
    items: TabItem[];
    /** The current tab's `value`. While it matches no item, no tab is current. */
    value?: string;
    /**
     * `split` divides the strip evenly; `inline` packs tabs from the left, and scrolls while they
     * don't fit.
     */
    variant?: 'split' | 'inline';
    label: string;
    /** One TabPanel per item. Panels live inside the root so bits-ui can pair them. */
    children: Snippet;
    class?: string;
    listClass?: string;
}
declare const Tabs: import("svelte").Component<Props, {}, "value">;
type Tabs = ReturnType<typeof Tabs>;
export default Tabs;
