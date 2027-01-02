import type { Component, Snippet } from 'svelte';
import type { IconProps } from './types.js';
/** What `Tabs` and `LinkTabs` put on the strip and on each item of it. */
export interface TabStripParts {
    /** For the strip, which holds the marker and the items as its own children. */
    class: string;
    style: string | undefined;
    onscroll: () => void;
    /** Whether the strip is a scroll container. */
    scrolls: boolean;
    marker: Snippet;
    /** Whether the items that have an icon are without their label now. */
    iconic: boolean;
    /** For each item, which says `data-state="active"` or `"inactive"`. */
    itemClass: (hasIcon: boolean) => string;
    /** Brings an item that is out of sight or under a fade clear of it. */
    reveal: (item: HTMLElement) => void;
}
interface Props {
    /** The element that `children` draws with the parts. */
    strip: HTMLElement | null;
    /** What the strip shows, so that it is measured anew when that changes. */
    items: {
        label: string;
        icon?: Component<IconProps>;
        badge?: string | number;
    }[];
    variant: 'split' | 'inline';
    iconOnly: boolean | 'narrow';
    listClass?: string;
    children: Snippet<[TabStripParts]>;
}
declare const TabStrip: Component<Props, {}, "">;
type TabStrip = ReturnType<typeof TabStrip>;
export default TabStrip;
