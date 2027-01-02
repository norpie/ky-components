import type { Component, Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { IconProps } from './types.js';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** A short heading, such as "No suppliers yet". */
    title?: string;
    /** The title's heading level; it changes the semantics only, not the size. */
    as?: 'h2' | 'h3' | 'h4';
    /** The sentence, such as "No records match". */
    children?: Snippet;
    /** Drawn above the title, for decoration: a screen reader skips it. */
    icon?: Component<IconProps>;
    /** Buttons or links under the text. */
    action?: Snippet;
}
declare const EmptyState: Component<Props, {}, "">;
type EmptyState = ReturnType<typeof EmptyState>;
export default EmptyState;
