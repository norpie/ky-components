import type { HTMLAttributes } from 'svelte/elements';
import type { CoverShape } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLSpanElement>, 'title'> {
    /** Written on the gradient that stands in for a missing picture, and what its colours come from. */
    title: string;
    src?: string | null;
    srcset?: string;
    sizes?: string;
    shape?: CoverShape;
    /** Two or more pictures, drawn as a square of 2 by 2 in place of `src`. The first four show. */
    covers?: string[];
    /** `contain` shows the whole of a picture that isn't the frame's shape. */
    fit?: 'cover' | 'contain';
    loading?: 'lazy' | 'eager';
}
/**
 * A picture in a frame of a fixed shape, or, without one and when it fails to load, the title on a
 * gradient made from it. It is decoration, so the title has to be written beside it too.
 */
declare const Cover: import("svelte").Component<Props, {}, "">;
type Cover = ReturnType<typeof Cover>;
export default Cover;
