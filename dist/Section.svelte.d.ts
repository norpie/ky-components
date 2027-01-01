import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
type Size = 'sm' | 'base' | 'lg';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title: string;
    /** The title's heading level. */
    as?: 'h2' | 'h3' | 'h4';
    /** The title's text size. `sm` is for a dense dashboard with many sections. */
    size?: Size;
    /** Of the title, such as `font-mono` for the name of a machine. */
    titleClass?: string;
    /** Muted text under the title. */
    description?: string;
    /**
     * The heading's id. It also names the section after the heading, which makes it a landmark, so
     * set it only for a section a reader would want to jump to.
     */
    titleId?: string;
    /** Rendered opposite the title: buttons, a text action, a caption. */
    actions?: Snippet;
    children: Snippet;
}
declare const Section: import("svelte").Component<Props, {}, "">;
type Section = ReturnType<typeof Section>;
export default Section;
