import type { Snippet } from 'svelte';
interface Props {
    /** What the setting is called. It names the row's control. */
    label: string;
    /** A muted line under the label. It describes the control. */
    description?: string;
    /** Why the value can't be saved, shown under the control. It marks the control invalid. */
    error?: string | null;
    /**
     * For a control that saves at once: turning `true` shows "Saved" beside it for two seconds.
     * Pass it from the start, as `false`, so that the region that announces it is already there.
     */
    saved?: boolean;
    /** For a text field or a set of segments: it gets a wider place, and on a phone its own line. */
    wide?: boolean;
    /**
     * The control: a field, a checkbox, a button, or a value as plain text, which is drawn muted.
     * A dialog that a button opens goes beside the row, since the row names the fields inside it.
     */
    children: Snippet;
    class?: string;
}
declare const SettingRow: import("svelte").Component<Props, {}, "">;
type SettingRow = ReturnType<typeof SettingRow>;
export default SettingRow;
