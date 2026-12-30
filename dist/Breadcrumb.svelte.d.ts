import type { Crumb } from './types.js';
interface Props {
    /** From the root down; the last is the current page. */
    crumbs: Crumb[];
    class?: string;
}
declare const Breadcrumb: import("svelte").Component<Props, {}, "">;
type Breadcrumb = ReturnType<typeof Breadcrumb>;
export default Breadcrumb;
