/** What every row of a menu shares. In a sheet it is 48 px high with larger text and icons. */
export declare const menuRow: string;
import type { Snippet } from 'svelte';
interface Props {
    open: boolean;
    onclose: () => void;
    /** Where the focus goes when the menu closes and nothing else has taken it. */
    trigger: HTMLElement | null;
    children: Snippet;
    /** At the top of the sheet. */
    title?: string;
    description?: string;
    sheet: boolean;
    history: boolean;
    closeLabel?: string;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    alignOffset?: number;
    /** Of the floating menu. */
    class?: string;
    /** The caller's class, which also goes on the sheet's body. */
    contentClass?: string;
}
declare const MenuContent: import("svelte").Component<Props, {}, "">;
type MenuContent = ReturnType<typeof MenuContent>;
export default MenuContent;
