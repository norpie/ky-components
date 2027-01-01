interface Props {
    count: number;
    /** The stop being read, or `null`. */
    index: number | null;
    /** The stop the keyboard starts at, the last one by default. */
    rest?: number;
    /** The stop in words. */
    valueText: (index: number) => string;
    label: string;
    describedby?: string;
    onread: (index: number) => void;
    onhide: () => void;
    onblur: () => void;
}
/**
 * The keyboard's and screen reader's way through a chart's stops: a native range, unseen, over the
 * plot. A phone's screen reader can't adjust a `role="slider"` that isn't one.
 */
declare const Scrub: import("svelte").Component<Props, {}, "">;
type Scrub = ReturnType<typeof Scrub>;
export default Scrub;
