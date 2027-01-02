interface Props {
    /** Whether Back answers a question with no, on a phone or a touch screen. */
    history?: boolean;
    /**
     * Each time a question shows, for an app that handles Back itself and has `history={false}`.
     * `close` answers that question with no, and does nothing once it is answered.
     */
    onopen?: (close: () => void) => void;
}
declare const ConfirmHost: import("svelte").Component<Props, {}, "">;
type ConfirmHost = ReturnType<typeof ConfirmHost>;
export default ConfirmHost;
