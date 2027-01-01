import type { Component, Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { IconProps } from '../types.js';
interface Props extends HTMLAttributes<HTMLDivElement> {
    children: Snippet;
    icon?: Component<IconProps>;
    /** Something is going on: a spinner takes the icon's place. */
    busy?: boolean;
    class?: string;
}
declare const ChatNote: Component<Props, {}, "">;
type ChatNote = ReturnType<typeof ChatNote>;
export default ChatNote;
