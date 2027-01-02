interface Props {
    /**
     * What is being waited on. Announced, so a busy control is not silent. Where text beside it
     * already says so, wrap the spinner in an `aria-hidden` element.
     */
    label?: string;
    /** Sized in em, so it matches whatever text it sits beside. */
    class?: string;
}
declare const Spinner: import("svelte").Component<Props, {}, "">;
type Spinner = ReturnType<typeof Spinner>;
export default Spinner;
