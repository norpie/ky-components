import type { Snippet } from 'svelte';
interface Props {
    /** Matches the TabItem this panel belongs to. */
    value: string;
    children: Snippet;
    class?: string;
}
declare const TabPanel: import("svelte").Component<Props, {}, "">;
type TabPanel = ReturnType<typeof TabPanel>;
export default TabPanel;
