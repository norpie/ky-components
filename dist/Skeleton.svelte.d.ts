interface Props {
    /** Width, height and shape. Defaults to a full-width line of text. */
    class?: string;
    /** For a width computed rather than chosen, which no utility can carry. */
    style?: string;
}
declare const Skeleton: import("svelte").Component<Props, {}, "">;
type Skeleton = ReturnType<typeof Skeleton>;
export default Skeleton;
