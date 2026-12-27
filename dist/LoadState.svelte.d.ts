import type { Snippet } from 'svelte';
import type { LoadPhase } from './types.js';
type Message = 'failed' | 'missing' | 'forbidden' | 'signed-out';
interface Props {
    /** Where the host's fetch stands. The host does the fetching. */
    state: LoadPhase;
    /**
     * The content, drawn when `ready` and, with `refreshing`, while loading again. Without it those two
     * draw nothing, for a page that only shows a message state.
     */
    children?: Snippet;
    /** With `state="loading"`, keep showing `children` (marked busy) instead of the placeholder. */
    refreshing?: boolean;
    /** The placeholder for a first load. Defaults to three lines of text. */
    loading?: Snippet;
    /** Shows a Try again button under the `failed` message. */
    onretry?: () => void;
    /** The action under the `signed-out` message, such as a link to the sign-in page. */
    signIn?: Snippet;
    /** Replaces the default heading of a message state. */
    titles?: Partial<Record<Message, string>>;
    /** Replaces the default sentence of a message state. */
    texts?: Partial<Record<Message, string | Snippet>>;
    /** The heading level of the message states' title. */
    as?: 'h2' | 'h3' | 'h4';
    class?: string;
}
declare const LoadState: import("svelte").Component<Props, {}, "">;
type LoadState = ReturnType<typeof LoadState>;
export default LoadState;
