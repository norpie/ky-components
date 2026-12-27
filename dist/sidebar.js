import { createContext } from 'svelte';
/**
 * What stands for a label where there is room for one letter. Not the locale's upper case, which could
 * differ between the server and the browser.
 */
export function initial(label) {
    const [first] = new Intl.Segmenter().segment(label.trim().toUpperCase());
    return first?.segment ?? '';
}
export const [getSidebar, setSidebar] = createContext();
