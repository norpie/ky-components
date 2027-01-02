import type { Snippet } from 'svelte';
import type { HTMLSelectAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLSelectAttributes, 'value' | 'size' | 'multiple' | 'class' | 'children'> {
    /** The options. For groups, or anything else an `<option>` can't say here, pass `children`. */
    items?: {
        value: string;
        label: string;
        disabled?: boolean;
    }[];
    /** `<option>`s and `<optgroup>`s, in place of `items` or after them. */
    children?: Snippet;
    value?: string;
    /** A first option with the value `''`. A required select can't go back to it. */
    placeholder?: string;
    /** The accessible name, for a select that is not wrapped in a `Field`. */
    label?: string;
    size?: 'sm' | 'md';
    /** On the box around the select. */
    class?: string;
}
declare const NativeSelect: import("svelte").Component<Props, {}, "value">;
type NativeSelect = ReturnType<typeof NativeSelect>;
export default NativeSelect;
