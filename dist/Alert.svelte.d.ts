import type { Snippet } from 'svelte';
import type { AriaRole, HTMLAttributes } from 'svelte/elements';
type Tone = 'info' | 'success' | 'warning' | 'error';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'role'> {
    tone?: Tone;
    title?: string;
    /**
     * The message as text. When the prop is passed, the alert is drawn only while the message is
     * not empty: `undefined`, `null` and `''` draw nothing, whatever else the alert has.
     */
    message?: string | null;
    /** The message. After `message`, if both are given. */
    children?: Snippet;
    /** Buttons or links beside the message, under it when the row is too narrow. */
    actions?: Snippet;
    /** The icon's accessible name. Defaults to "Information", "Success", "Warning" or "Error". */
    toneLabel?: string;
    /**
     * The role of the message, without the actions. By default an error is an `alert`, read at once
     * when it appears, and the other tones are a `status`, read when the screen reader is idle.
     * `note` is not read by itself, which suits a text that changes often, such as a countdown.
     */
    role?: AriaRole;
}
declare const Alert: import("svelte").Component<Props, {}, "">;
type Alert = ReturnType<typeof Alert>;
export default Alert;
