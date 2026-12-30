import type { HTMLInputAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLInputAttributes, 'type' | 'class' | 'size'> {
    value?: string;
    /** As `Input`'s. */
    size?: 'sm' | 'md' | number;
    /** The field's accessible name, such as "Search orders". */
    label: string;
    /** Lets `/` focus the field from elsewhere on the page, and draws the key on a desktop. */
    shortcut?: boolean;
    /** On the box around the input, so it takes the field's width and margin. */
    class?: string;
}
declare const SearchField: import("svelte").Component<Props, {}, "value">;
type SearchField = ReturnType<typeof SearchField>;
export default SearchField;
