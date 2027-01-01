import type { Snippet } from 'svelte';
type Width = 'narrow' | 'default' | 'wide';
type Gap = 'default' | 'tight';
interface Props {
    /**
     * The widest the column gets: 48rem for `narrow`, 70rem for `default`, no limit for `wide`. It
     * is centred.
     */
    width?: Width;
    /** Between the page's parts. `tight` is for a list page. */
    gap?: Gap;
    /** `main` for a page outside `AppShell`, which already has a `main`. */
    as?: 'div' | 'main';
    /**
     * The page's parts, one under the other. The column is a container, so `@md:` and the other
     * container queries in it measure the column rather than the window.
     */
    children: Snippet;
    /** On the column. */
    class?: string;
}
declare const Page: import("svelte").Component<Props, {}, "">;
type Page = ReturnType<typeof Page>;
export default Page;
