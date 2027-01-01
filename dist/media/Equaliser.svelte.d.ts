import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** The bars move. Paused, or under reduced motion, they stand still. */
    playing?: boolean;
    /** The accessible name, such as "Playing". Without one the mark is decoration. */
    label?: string;
}
/** Three bars that mark what is playing, in the colour of the text around them. */
declare const Equaliser: import("svelte").Component<Props, {}, "">;
type Equaliser = ReturnType<typeof Equaliser>;
export default Equaliser;
