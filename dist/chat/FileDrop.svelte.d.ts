import type { Snippet } from 'svelte';
interface Props {
    /** The files dropped anywhere on the content, unfiltered. */
    onfiles: (files: File[]) => void;
    /** Said over the content while files are dragged over it. */
    label?: string;
    /** Leaves drags to what is inside, and to the browser. */
    disabled?: boolean;
    children: Snippet;
    class?: string;
}
declare const FileDrop: import("svelte").Component<Props, {}, "">;
type FileDrop = ReturnType<typeof FileDrop>;
export default FileDrop;
