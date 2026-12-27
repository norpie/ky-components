import type { Component, Snippet } from 'svelte';
import type { IconProps } from './types.js';
interface Props {
    children: Snippet;
    /** Small uppercase kicker above the title. */
    eyebrow?: string;
    title?: string;
    /** Drawn in the accent, on the title's own line. Needs a title to sit beside. */
    icon?: Component<IconProps>;
    /** Set when the panel's own aria-labelledby should point at the heading. */
    titleId?: string;
    /** The title's heading level. `h3` is for a panel inside another, at `text-base`. */
    as?: 'h1' | 'h2' | 'h3';
    /** Rendered opposite the title: a text action, a badge, a caption. */
    action?: Snippet;
    /** No padding on the panel; the header keeps its inset, so a list can meet the edges below it. */
    flush?: boolean;
    class?: string;
    'aria-label'?: string;
}
declare const Panel: Component<Props, {}, "">;
type Panel = ReturnType<typeof Panel>;
export default Panel;
