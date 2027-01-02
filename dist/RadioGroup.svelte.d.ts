import { RadioGroup } from 'bits-ui';
import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'id' | 'role'> {
    id?: string;
    /** The `value` of the chosen radio. Unset or `null` is none. */
    value?: string | null;
    /** Names the group. Inside a `Field` the field's label and hint name it instead. */
    label?: string;
    /** The choice is submitted with the form under this name. Nothing is while none is chosen. */
    name?: string;
    /** Blocks a form submit while none is chosen. Defaults to the `Field`'s `required`. */
    required?: boolean;
    disabled?: boolean;
    /** `Radio`s, at any depth. */
    children: Snippet;
    class?: string;
}
declare const RadioGroup: import("svelte").Component<Props, {}, "value">;
type RadioGroup = ReturnType<typeof RadioGroup>;
export default RadioGroup;
