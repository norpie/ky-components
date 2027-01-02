import { Switch } from 'bits-ui';
import type { HTMLButtonAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLButtonAttributes, 'children' | 'type' | 'role' | 'name' | 'value' | 'disabled' | 'class' | 'id' | 'form'> {
    id?: string;
    form?: string;
    checked?: boolean;
    /** The text beside the switch. Without it, name the switch with `aria-label`. */
    label?: string;
    /** A second line under the label. A press on it toggles the switch, and it describes it. */
    description?: string;
    /** Submitted with the form under this name. */
    name?: string;
    /** Submitted when on. */
    value?: string;
    /** Blocks a form submit while off. Defaults to the `Field`'s `required`. */
    required?: boolean;
    disabled?: boolean;
    /**
     * The change is being saved: a spinner shows in the thumb and presses do nothing. The switch
     * keeps its focus, which `disabled` would drop.
     */
    busy?: boolean;
    /**
     * Announced while busy. Pass `busy` from the start, as `false`, so that the region that
     * announces it is already there.
     */
    busyText?: string;
    /**
     * On the element around the switch and the text. `w-full`, `flex-row-reverse` and `justify-between`
     * puts the switch at the end of a row.
     */
    class?: string;
}
declare const Switch: import("svelte").Component<Props, {}, "checked">;
type Switch = ReturnType<typeof Switch>;
export default Switch;
