import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLButtonAttributes, 'children' | 'type' | 'role' | 'name' | 'value' | 'disabled' | 'class' | 'id' | 'form'> {
    id?: string;
    /** What the group's `value` is while this radio is chosen. */
    value: string;
    /** The text next to the circle. Without it or `children`, name the radio with `aria-label`. */
    label?: string;
    /** Drawn instead of `label`, for more than a line of text. It is part of the clickable label. */
    children?: Snippet;
    disabled?: boolean;
    /** On the element around the circle and the text. */
    class?: string;
}
declare const Radio: import("svelte").Component<Props, {}, "">;
type Radio = ReturnType<typeof Radio>;
export default Radio;
