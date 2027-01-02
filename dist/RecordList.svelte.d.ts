import type { Snippet } from 'svelte';
import type { RecordItem } from './types.js';
interface Props {
    records: RecordItem[];
    /**
     * Rendered along the bottom of every card, with the record as its argument: a status
     * badge, a row of actions, a reference. It takes a snippet rather than more fields
     * because those are components, and a component does not fit in a string.
     */
    footer?: Snippet<[RecordItem]>;
    /** Read out for a missing value, which is drawn as a dash. */
    emptyText?: string;
    class?: string;
}
declare const RecordList: import("svelte").Component<Props, {}, "">;
type RecordList = ReturnType<typeof RecordList>;
export default RecordList;
