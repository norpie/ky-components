import { Select } from 'bits-ui';
import type { HTMLButtonAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLButtonAttributes, 'value' | 'children' | 'type' | 'role' | 'name' | 'disabled' | 'class' | 'id' | 'form'> {
    id?: string;
    items: {
        value: string;
        label: string;
        disabled?: boolean;
    }[];
    value?: string;
    /** Whether the list is showing. */
    open?: boolean;
    /**
     * The accessible name, for a select that is not wrapped in a `Field`. A `Field` names the
     * select through `aria-labelledby`, so a select inside one leaves this unset.
     */
    label?: string;
    placeholder?: string;
    /** What the list says when `items` is empty. */
    empty?: string;
    disabled?: boolean;
    /** Submitted with the form under this name. */
    name?: string;
    /** Blocks a form submit while empty. Defaults to the `Field`'s `required`. */
    required?: boolean;
    /** Shows a button that sets the value back to `''` while something is selected. */
    clearable?: boolean;
    /** Names the clear button, followed by the label: "Clear Item". */
    clearLabel?: string;
    /** On the trigger, or on the box around the trigger and clear button when `clearable`. */
    class?: string;
    contentClass?: string;
}
declare const Select: import("svelte").Component<Props, {}, "open" | "value">;
type Select = ReturnType<typeof Select>;
export default Select;
