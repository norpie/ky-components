import type { HTMLInputAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLInputAttributes, 'type' | 'value' | 'files'> {
    /** The chosen files. Bind it to read them, and assign `null` to clear the choice. */
    files?: FileList | null;
}
declare const FileInput: import("svelte").Component<Props, {}, "files">;
type FileInput = ReturnType<typeof FileInput>;
export default FileInput;
