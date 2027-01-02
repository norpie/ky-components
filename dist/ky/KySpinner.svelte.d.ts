interface Props {
    /** The mark opens and turns while this is on, and closes into the mark again after. */
    loading?: boolean;
    /** What is announced while it loads. An empty string announces nothing. */
    label?: string;
    /** Called when it has closed into the mark again after loading. */
    onsettled?: () => void;
    /** Sets the size by height; without one it is as tall as the text's size. */
    class?: string;
}
declare const KySpinner: import("svelte").Component<Props, {}, "">;
type KySpinner = ReturnType<typeof KySpinner>;
export default KySpinner;
