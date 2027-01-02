import type { Component, Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
import type { IconProps } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    children: Snippet;
    /** Small uppercase kicker above the title. */
    eyebrow?: string;
    title?: string;
    /**
     * Makes the title a link, and a press anywhere in the panel, but on a control or selected
     * text, presses it. A middle-click there opens it in a new tab; a right-click gets the page's
     * own menu. Needs a title.
     */
    href?: string;
    /** Where the title's link opens, such as `_blank` for a new tab. */
    target?: HTMLAnchorAttributes['target'];
    /** The title's link's `rel`, such as `noreferrer` for an address elsewhere. */
    rel?: HTMLAnchorAttributes['rel'];
    /** Muted text under the title. */
    description?: string;
    /** Before the title and its text, for a logo. */
    leading?: Snippet;
    /** Drawn muted, on the title's own line. Needs a title to sit beside. */
    icon?: Component<IconProps>;
    /** Set when the panel's own aria-labelledby should point at the heading. */
    titleId?: string;
    /** The title's heading level. */
    as?: 'h1' | 'h2' | 'h3';
    /** The title's text size. `sm` is for a panel inside a panel. */
    size?: 'base' | 'sm';
    /** Of the title, such as `font-mono` for the name of a machine. */
    titleClass?: string;
    /** Rendered opposite the title: a text action, a badge, a caption. */
    action?: Snippet;
    /**
     * At the left of a row under a line at the panel's foot: how the panel's object stands. It is
     * announced when it changes.
     */
    status?: Snippet;
    /** Buttons at the right of the foot's row. On a phone they share its width. */
    footer?: Snippet;
    /** No padding on the panel; the header keeps its inset, so a list can meet the edges below it. */
    flush?: boolean;
    class?: string;
}
declare const Panel: Component<Props, {}, "">;
type Panel = ReturnType<typeof Panel>;
export default Panel;
