import type { Component } from 'svelte';
import type { IconProps } from './types.js';
interface Props {
    label: string;
    icon?: Component<IconProps>;
    badge?: string | number;
    /**
     * The label can be hidden. It then has an element of its own in both forms: one that came and
     * went would have the marker observe the strip anew in the middle of a resize.
     */
    collapsible?: boolean;
    /** The label is there for a screen reader alone. */
    hidden?: boolean;
    /**
     * In the copy that is only measured: the texts are drawn by CSS, so that a search of the page
     * and a test don't find them twice.
     */
    ghost?: boolean;
}
declare const TabLabel: Component<Props, {}, "">;
type TabLabel = ReturnType<typeof TabLabel>;
export default TabLabel;
