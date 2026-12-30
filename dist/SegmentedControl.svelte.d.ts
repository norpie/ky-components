import type { SegmentedItem } from './types.js';
interface Props {
    items: SegmentedItem[];
    value: string;
    /** Names the group. Inside a `Field` the field's label and hint name it instead. */
    label: string;
    /**
     * `prominent` is the full-width, text-sized form: equal columns, a taller hit area,
     * and the label at reading size. It is what an order side needs, and it is a size
     * rather than a second component because the behaviour is identical.
     */
    size?: 'compact' | 'prominent';
    class?: string;
}
declare const SegmentedControl: import("svelte").Component<Props, {}, "value">;
type SegmentedControl = ReturnType<typeof SegmentedControl>;
export default SegmentedControl;
