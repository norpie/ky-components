import type { HTMLAttributes } from 'svelte/elements';
import type { MessageImage } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    images: MessageImage[];
    /**
     * `cover` shows several as squares and cuts a very tall one. `contain` cuts nothing: each keeps
     * its shape, as high as the others at most.
     */
    fit?: 'cover' | 'contain';
    /** Makes each picture a button. */
    onopen?: (index: number) => void;
    /** The button's accessible name. */
    openLabel?: (image: MessageImage, index: number) => string;
    /** Aligned to the end, as on the reader's own message. */
    end?: boolean;
    class?: string;
}
declare const MessageImages: import("svelte").Component<Props, {}, "">;
type MessageImages = ReturnType<typeof MessageImages>;
export default MessageImages;
