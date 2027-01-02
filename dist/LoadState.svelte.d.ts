import { type Snippet } from 'svelte';
import type { Loaded } from './load.svelte.js';
import type { LoadPhase } from './types.js';
declare function $$render<T = unknown>(): {
    props: {
        /** Where the host's fetch stands, for a host that does its own. Without `loaded`. */
        state?: LoadPhase;
        /** What `load` returned, in place of `state`. */
        loaded?: Loaded<T>;
        /**
         * The content, drawn when `ready`, and while loading again with `loaded` data or `refreshing`. It
         * is given `loaded.data`. Without it those draw nothing, for a page that only shows a message.
         */
        children?: Snippet<[T]>;
        /** With `state="loading"`, keep showing `children` (marked busy) instead of the placeholder. */
        refreshing?: boolean;
        /** The placeholder for a first load. Defaults to three lines of text. */
        loading?: Snippet;
        /** Says that the data of `loaded` has nothing to show. */
        isEmpty?: (data: T) => boolean;
        /** The heading where `isEmpty`. */
        emptyTitle?: string;
        /** The sentence where `isEmpty`. */
        emptyText?: string;
        /** Replaces what is drawn where `isEmpty`. */
        empty?: Snippet;
        /**
         * Shows a Try again button under the `failed` and `limited` messages. Defaults to
         * `loaded.reload`. After it was pressed the focus follows what is drawn in the message's place,
         * unless the reader moves it.
         */
        onretry?: () => void;
        /** The action under the `signed-out` message, such as a link to the sign-in page. */
        signIn?: Snippet;
        /** Replaces the default heading of a message state. */
        titles?: Partial<Record<"failed" | "missing" | "forbidden" | "signed-out" | "limited", string>>;
        /** Replaces `loaded.failure` or the default sentence of a message state. */
        texts?: Partial<Record<"failed" | "missing" | "forbidden" | "signed-out" | "limited", string | Snippet>>;
        /** The heading level of the message states' title. */
        as?: "h2" | "h3" | "h4";
        class?: string;
    };
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T = unknown> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T = unknown>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T = unknown>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const LoadState: $$IsomorphicComponent;
type LoadState<T = unknown> = InstanceType<typeof LoadState<T>>;
export default LoadState;
