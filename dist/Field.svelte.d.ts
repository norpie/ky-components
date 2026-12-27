import type { Snippet } from 'svelte';
interface Props {
    label: string;
    /** Unit or denomination, shown under the label: "$ / unit", "kg". */
    hint?: string;
    /** A message shown under the control, for example a validation error. It marks the control invalid and describes it. */
    error?: string | null;
    /** Shows a required mark after the label and marks the control required. */
    required?: boolean;
    /** Hides the label visually. It still names the control. The required mark is hidden with it. */
    hideLabel?: boolean;
    children: Snippet;
    class?: string;
}
declare const Field: import("svelte").Component<Props, {}, "">;
type Field = ReturnType<typeof Field>;
export default Field;
