import type { Snippet } from 'svelte';
interface Props {
    /** On a detail page, the entity's name: its kind is in the breadcrumb. */
    title: string;
    /** One sentence under the title. */
    summary?: string;
    /** Before the title, for the entity's own icon. */
    leading?: Snippet;
    /** At the right: a period picker, buttons. */
    actions?: Snippet;
    /** An explanation longer than a line, in a disclosure under the summary. */
    about?: Snippet;
    /** The disclosure's label. */
    aboutLabel?: string;
    class?: string;
}
declare const PageHeader: import("svelte").Component<Props, {}, "">;
type PageHeader = ReturnType<typeof PageHeader>;
export default PageHeader;
