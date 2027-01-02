import type { SidebarCountTone } from './types.js';
/** A count drawn as text. */
export declare const countTones: Record<SidebarCountTone, string>;
/** A count's dot, or the pill behind its number. */
export declare const countGrounds: Record<SidebarCountTone, string>;
export interface SidebarContext {
    /** Drawn as an icon rail: collapsed, and not inside the drawer. */
    readonly rail: boolean;
    /** This copy of the panel is the one inside the phone drawer. */
    readonly drawer: boolean;
    /** Some link has an icon, so a link without one keeps the icon's space to line up. */
    readonly icons: boolean;
    readonly collapsed: boolean;
    toggle(): void;
    /** Closes the drawer. Harmless in the inline sidebar. */
    close(): void;
}
/**
 * What stands for a label where there is room for one letter. Not the locale's upper case, which could
 * differ between the server and the browser.
 */
export declare function initial(label: string): string;
export declare function setSidebar(context: SidebarContext): void;
/** The sidebar around a component, or undefined outside one. */
export declare function findSidebar(): SidebarContext | undefined;
/** For the parts that only work in a sidebar. */
export declare function getSidebar(): SidebarContext;
