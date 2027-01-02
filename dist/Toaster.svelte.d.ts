/**
 * Where toasts from `toast.success`, `toast.info` and `toast.error` appear. Mount it once, near
 * the root. Errors go in an alert region and stay until dismissed; successes and infos go in a
 * status region and time out.
 */
interface Props {
    /** Accessible name of the region. */
    label?: string;
    /** Accessible name of each toast's close button. */
    dismissLabel?: string;
    class?: string;
}
declare const Toaster: import("svelte").Component<Props, {}, "">;
type Toaster = ReturnType<typeof Toaster>;
export default Toaster;
