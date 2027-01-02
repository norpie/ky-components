import { getContext, setContext } from 'svelte';
/** A count drawn as text. */
export const countTones = {
    neutral: 'text-ink-muted',
    attention: 'text-amber',
    critical: 'text-red'
};
/** A count's dot, or the pill behind its number. */
export const countGrounds = {
    neutral: 'bg-ink-muted',
    attention: 'bg-amber',
    critical: 'bg-red'
};
/**
 * What stands for a label where there is room for one letter. Not the locale's upper case, which could
 * differ between the server and the browser.
 */
export function initial(label) {
    const [first] = new Intl.Segmenter().segment(label.trim().toUpperCase());
    return first?.segment ?? '';
}
const key = Symbol('ky-sidebar');
export function setSidebar(context) {
    setContext(key, context);
}
/** The sidebar around a component, or undefined outside one. */
export function findSidebar() {
    return getContext(key);
}
/** For the parts that only work in a sidebar. */
export function getSidebar() {
    const context = findSidebar();
    if (!context)
        throw new Error('This component belongs in a Sidebar or an AppShell');
    return context;
}
