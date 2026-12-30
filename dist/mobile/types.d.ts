import type { Component } from 'svelte';
import type { IconProps, SidebarCountTone } from '../types.js';
/** What a swipe on a `SwipeRow` leads to. */
export interface SwipeAction {
    /** Drawn under the icon. */
    label: string;
    icon: Component<IconProps>;
    /** The colour of its ground. `neutral` when left out. */
    tone?: 'neutral' | 'accent' | 'danger';
    /** Runs on the action. For `dismiss`, a row that is still there afterwards comes back. */
    onselect: () => unknown;
}
/** A destination in a `BottomNav`. */
export interface BottomNavItem {
    href: string;
    /** Drawn under the icon, cut off when there is no room. */
    label: string;
    icon: Component<IconProps>;
    /** Marks the one the reader is on. */
    active?: boolean;
    /** A number at the icon's corner, as "99+" past 99. None is drawn for 0. */
    count?: number;
    /** What is counted, for a screen reader, such as "unread letters". */
    countLabel?: string;
    /** The colour of the count or the dot. `neutral` when left out. */
    countTone?: SidebarCountTone;
    /** Draws a dot and says what it means to a screen reader, as "New messages". Not beside a count. */
    dot?: string;
    /** Runs on a press of the link, which `preventDefault` stops from being followed. */
    onclick?: (event: MouseEvent) => void;
}
