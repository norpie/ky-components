import type { Component } from 'svelte';
import { type Theme } from './theme.svelte.js';
import type { IconProps } from './types.js';
interface Props {
    /** The group's heading. An empty string draws none. */
    label?: string;
    /** Drawn before each choice's name. The package has no icons of its own. */
    icons?: Partial<Record<Theme, Component<IconProps>>>;
    class?: string;
}
declare const ThemeMenuGroup: Component<Props, {}, "">;
type ThemeMenuGroup = ReturnType<typeof ThemeMenuGroup>;
export default ThemeMenuGroup;
