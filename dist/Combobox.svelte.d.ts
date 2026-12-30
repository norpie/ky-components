import { Combobox } from 'bits-ui';
import { type Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
import type { ChoiceItem } from './types.js';
interface Props extends Omit<HTMLInputAttributes, 'value' | 'children' | 'type' | 'role' | 'name' | 'disabled' | 'class' | 'id' | 'form'> {
    id?: string;
    items: ChoiceItem[];
    value?: string;
    /** Whether the list is showing. */
    open?: boolean;
    /**
     * The accessible name, for a combobox that is not inside a `Field`. A `Field` names it
     * through `aria-labelledby`, so one inside a field leaves this unset.
     */
    label?: string;
    placeholder?: string;
    /** What the list says when there are no rows to show. */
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
    /** Filter `items` by the typed text. `false` shows `items` as given, for a host-side search. */
    filter?: boolean;
    /**
     * Called with the typed text on each input, and with the current text (normally `''`) each
     * time the list opens. Debouncing and dropping stale answers are the caller's. The rows stay,
     * and can be picked, until `items` changes; empty it here to hide the previous results.
     */
    onsearch?: (text: string) => void;
    /** Shows `loadingText` in the list. */
    loading?: boolean;
    loadingText?: string;
    /** Shows this message in the list, in red. Not `error`, which belongs to the `Field`. */
    loadError?: string | null;
    /**
     * The label of the selected item while it is not in `items`, as when `items` holds the
     * results of the latest search. Changing it replaces the label the component remembers from
     * `items`, so a renamed record shows its new name.
     */
    selectedLabel?: string;
    class?: string;
    contentClass?: string;
    /** Draws one row. Without it a row is its label, and its note at the right. */
    row?: Snippet<[ChoiceItem]>;
    /**
     * On a phone or a touch screen the field is a button that opens a sheet with the search and the
     * list. Set false to search in the field and keep the list under it.
     */
    sheet?: boolean;
    /** Whether Back closes the sheet. */
    history?: boolean;
    /** Of the sheet's close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
}
declare const Combobox: import("svelte").Component<Props, {}, "value" | "open">;
type Combobox = ReturnType<typeof Combobox>;
export default Combobox;
