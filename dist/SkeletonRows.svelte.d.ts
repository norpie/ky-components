import type { TableColumn } from './types.js';
interface Props {
    /** The same model the table was given, so the bars land in its columns. */
    columns: TableColumn[];
    /** How many rows to stand in for. */
    rows?: number;
}
declare const SkeletonRows: import("svelte").Component<Props, {}, "">;
type SkeletonRows = ReturnType<typeof SkeletonRows>;
export default SkeletonRows;
