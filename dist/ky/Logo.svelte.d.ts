interface Props {
    /** The mark, the mark redrawn on a 16 px grid for that size, or the mark beside "K/Y". */
    variant?: 'mark' | 'icon' | 'wordmark';
    /** What screen readers call it. An empty string hides it from them. */
    label?: string;
    /** Sets the size by height; without one it is as tall as the text's size. */
    class?: string;
}
declare const Logo: import("svelte").Component<Props, {}, "">;
type Logo = ReturnType<typeof Logo>;
export default Logo;
