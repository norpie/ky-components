interface Props {
    /** Whether something has changed since it was saved, such as a draft's `dirty`. */
    dirty: boolean;
    /** Say which section has changed: "Unsaved changes to your profile". */
    text?: string;
    /** In place of `text` on a phone. */
    shortText?: string;
    /** The save is running: Save shows a spinner and Discard is disabled. */
    busy?: boolean;
    /** Announced while busy. */
    busyText?: string;
    /**
     * Why the last save failed. It takes the text's place, Save becomes `retryLabel`, and the bar
     * stays while it is set.
     */
    error?: string | null;
    /** Called by Save, unless `form` is set. */
    onsave?: () => void;
    /** Put the fields back and clear `error`, or a failed save's bar stays. */
    ondiscard: () => void;
    /** The id of a form that Save submits, in place of calling `onsave`. */
    form?: string;
    saveLabel?: string;
    /** Save's label while there is an `error`. */
    retryLabel?: string;
    discardLabel?: string;
    /** Announced after a save that succeeded. */
    savedText?: string;
    /** On the element around the bar. */
    class?: string;
}
/**
 * The bar that appears once a group of fields has changed, with Save and Discard. Put it last in the
 * page's column, outside narrower sections, or on a desktop it scrolls away with its section.
 *
 * On a phone it is fixed to the window's bottom edge. In Chrome before 129, Firefox before 133 and
 * Safari 18.3 and earlier, a container such as `Page` holds it, so it shows at the end of the page.
 */
declare const SaveBar: import("svelte").Component<Props, {}, "">;
type SaveBar = ReturnType<typeof SaveBar>;
export default SaveBar;
