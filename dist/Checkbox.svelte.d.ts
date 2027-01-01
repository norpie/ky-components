import { Checkbox } from 'bits-ui';
import type { HTMLButtonAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLButtonAttributes, 'children' | 'type' | 'role' | 'name' | 'value' | 'disabled' | 'class' | 'id' | 'form'> {
    id?: string;
    form?: string;
    checked?: boolean;
    /** The text next to the box. Without it, name the box with `aria-label`. */
    label?: string;
    /** A second line under the label. A press on it toggles the box, and it describes it. */
    description?: string;
    /** Submitted with the form under this name. */
    name?: string;
    /** Submitted when checked. */
    value?: string;
    /** Blocks a form submit while unchecked. Defaults to the `Field`'s `required`. */
    required?: boolean;
    disabled?: boolean;
    /** On the element around the box and the label. */
    class?: string;
}
declare const Checkbox: import("svelte").Component<Props, {}, "checked">;
type Checkbox = ReturnType<typeof Checkbox>;
export default Checkbox;
