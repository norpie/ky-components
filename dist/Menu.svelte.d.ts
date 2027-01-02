import type { Snippet } from 'svelte';
interface Props {
    /** What opens the menu. Rendered inside the trigger button. */
    trigger: Snippet;
    children: Snippet;
    open?: boolean;
    /** The accessible name of the trigger, for a trigger that is an icon or an initial. */
    label?: string;
    /** Which edge of the trigger the menu lines up with. */
    align?: 'start' | 'center' | 'end';
    /** The trigger's look. `ghost` has no border or fill until it is under the pointer or open. */
    variant?: 'secondary' | 'ghost';
    /** As wide as it is high, for a trigger that is only an icon. */
    square?: boolean;
    /** A caret after the trigger's content. By default a `secondary` trigger that isn't `square` has one. */
    caret?: boolean;
    /** Names the thing the menu is for, at the top of the sheet. */
    title?: string;
    /** A muted line under the title. */
    description?: string;
    /** On a phone and a touch screen the menu is a sheet at the bottom of the window. */
    sheet?: boolean;
    /** Whether Back closes the sheet. */
    history?: boolean;
    /** Of the sheet's close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
    /**
     * Of the trigger: `open` still opens the menu. An item that disables its own menu drops the
     * focus, which would have returned to the trigger.
     */
    disabled?: boolean;
    class?: string;
    contentClass?: string;
}
declare const Menu: import("svelte").Component<Props, {}, "open">;
type Menu = ReturnType<typeof Menu>;
export default Menu;
