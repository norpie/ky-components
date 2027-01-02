import type { Component, Snippet } from 'svelte';
import type { Theme } from './theme.svelte.js';
import type { IconProps } from './types.js';
interface Props {
    /** The signed-in account. */
    name?: string | null;
    /** The session isn't known yet: a placeholder stands where the name will be. */
    loading?: boolean;
    /** The trigger's accessible name, before the account's own. */
    label?: string;
    /** Shown in the trigger while there is no name. An empty string shows none. */
    signedOutText?: string;
    /**
     * `icon` is the icon alone, with no border or fill until it is under the pointer: for a top
     * bar. The name then heads the menu at every width.
     */
    variant?: 'button' | 'icon';
    /**
     * Drawn before the name. With one, the name is hidden below the sm breakpoint and heads the
     * menu there instead.
     */
    icon?: Component<IconProps>;
    /**
     * Replaces what the trigger shows, such as with initials. The name then heads the menu at
     * every width.
     */
    trigger?: Snippet;
    /** The host's items, under the theme choice. */
    children?: Snippet;
    /** `ThemeMenuGroup`'s `icons`. */
    themeIcons?: Partial<Record<Theme, Component<IconProps>>>;
    open?: boolean;
    /** Which edge of the trigger the menu lines up with. */
    align?: 'start' | 'center' | 'end';
    /**
     * On a phone and a touch screen the menu is a sheet at the bottom of the window, headed by the
     * account's name.
     */
    sheet?: boolean;
    /** Whether Back closes the sheet. */
    history?: boolean;
    /** Of the sheet's close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
    /** Of the trigger. */
    class?: string;
    contentClass?: string;
}
declare const AccountMenu: Component<Props, {}, "open">;
type AccountMenu = ReturnType<typeof AccountMenu>;
export default AccountMenu;
