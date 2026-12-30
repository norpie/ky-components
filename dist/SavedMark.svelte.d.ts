interface Props {
    /**
     * Turning `true` shows the mark for two seconds, after which it fades although this stays
     * `true`. Set it `false` when saving starts again, which hides the mark at once.
     */
    saved: boolean;
    /** The word beside the check. On a phone only the check is drawn. */
    text?: string;
    class?: string;
}
declare const SavedMark: import("svelte").Component<Props, {}, "">;
type SavedMark = ReturnType<typeof SavedMark>;
export default SavedMark;
