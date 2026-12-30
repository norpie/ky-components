import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLButtonAttributes, 'children' | 'class'> {
    children: Snippet;
    /** Whether a toggle is on. Leave it out for a chip that does something once. */
    pressed?: boolean;
    class?: string;
}
declare const Chip: import("svelte").Component<Props, {}, "">;
type Chip = ReturnType<typeof Chip>;
export default Chip;
