import type { DescriptionItem } from './types.js';
interface Props {
    items: DescriptionItem[];
    /** Read out for an empty value, which is drawn as a dash. */
    emptyText?: string;
    class?: string;
}
declare const DescriptionList: import("svelte").Component<Props, {}, "">;
type DescriptionList = ReturnType<typeof DescriptionList>;
export default DescriptionList;
