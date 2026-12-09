import { createContext } from 'svelte';

export interface SidebarContext {
	/** Drawn as an icon rail: collapsed, and not inside the drawer. */
	readonly rail: boolean;
	/** This copy of the panel is the one inside the phone drawer. */
	readonly drawer: boolean;
	readonly collapsed: boolean;
	toggle(): void;
	/** Closes the drawer; does nothing in the inline sidebar. */
	close(): void;
}

export const [getSidebar, setSidebar] = createContext<SidebarContext>();
