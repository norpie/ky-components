import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onchange'> {
    /** The shown attempt, from 0. */
    index: number;
    count: number;
    onchange: (index: number) => void;
    /** Asks for another attempt, offered by the next button at the last one. */
    onnew?: () => void;
    disabled?: boolean;
    /** A new attempt is being made: the next button spins. */
    busy?: boolean;
    /** Read out while `busy`. */
    busyText?: string;
    previousLabel?: string;
    nextLabel?: string;
    newLabel?: string;
    /** The place in words, which is read when it changes. `n` counts from 1. */
    countLabel?: (n: number, count: number) => string;
    /** The place as it is drawn. */
    countText?: (n: number, count: number) => string;
    class?: string;
}
declare const MessageAttempts: import("svelte").Component<Props, {}, "">;
type MessageAttempts = ReturnType<typeof MessageAttempts>;
export default MessageAttempts;
