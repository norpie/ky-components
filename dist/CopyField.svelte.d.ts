/**
 * A read-only value with a button that copies it. Needs a `TooltipProvider` above it,
 * as `IconButton` does. Inside a `Field` the label names the input.
 */
interface Props {
    value: string;
    /** The input's name when no `Field` label wraps it. */
    'aria-label'?: string;
    /** The button's tooltip and accessible name. */
    copyLabel?: string;
    /** Shown in its place for two seconds after a copy, and announced. */
    copiedLabel?: string;
    /** Shown for two seconds, and announced, when the browser refuses to copy. */
    failedLabel?: string;
    class?: string;
}
declare const CopyField: import("svelte").Component<Props, {}, "">;
type CopyField = ReturnType<typeof CopyField>;
export default CopyField;
