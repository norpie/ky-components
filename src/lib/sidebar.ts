import { getContext, setContext } from 'svelte';
import type { SidebarCountTone } from './types.js';

/** A count drawn as text. */
export const countTones: Record<SidebarCountTone, string> = {
	neutral: 'text-ink-muted',
	attention: 'text-amber',
	critical: 'text-red'
};

/** A count's dot, or the pill behind its number. */
export const countGrounds: Record<SidebarCountTone, string> = {
	neutral: 'bg-ink-muted',
	attention: 'bg-amber',
	critical: 'bg-red'
};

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
export function initial(label: string): string {
	const [first] = new Intl.Segmenter().segment(label.trim().toUpperCase());
	return first?.segment ?? '';
}

const key = Symbol('ky-sidebar');

export function setSidebar(context: SidebarContext): void {
	setContext(key, context);
}

/** The sidebar around a component, or undefined outside one. */
export function findSidebar(): SidebarContext | undefined {
	return getContext<SidebarContext | undefined>(key);
}

/** For the parts that only work in a sidebar. */
export function getSidebar(): SidebarContext {
	const context = findSidebar();
	if (!context) throw new Error('This component belongs in a Sidebar or an AppShell');
	return context;
}
