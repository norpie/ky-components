import { untrack } from 'svelte';
// As in `toast`, the lists are changed from plain variables and only assigned to state, since an
// effect's cleanup reads the old value of a state.
let queued = [];
let questions = $state.raw([]);
let mounted = [];
// The first one mounted draws the questions, so that a second can't draw them again.
let hosts = $state.raw([]);
// True until the task in which the last host went is over.
let justLeft = false;
/**
 * Asks the reader and resolves to true for the confirm button, false for every other way of closing.
 * Questions asked together are shown one at a time. A `ConfirmHost` has to be mounted.
 */
export function confirm(options) {
    const homeless = () => new Error('confirm() needs a <ConfirmHost />: mount one near the root of the app.');
    // On a server the queue would be shared by every request.
    if (typeof window === 'undefined')
        return Promise.reject(homeless());
    const { signal } = options;
    if (signal?.aborted)
        return Promise.resolve(false);
    return new Promise((resolve, reject) => {
        const question = {
            options,
            resolve(confirmed) {
                signal?.removeEventListener('abort', withdraw);
                resolve(confirmed);
            }
        };
        function withdraw() {
            untrack(() => (queued = questions = queued.filter((other) => other !== question)));
            question.resolve(false);
        }
        signal?.addEventListener('abort', withdraw);
        // Untracked for a `confirm()` in a `$derived` or an `{#await}`, where Svelte refuses the write.
        untrack(() => (queued = questions = [...queued, question]));
        if (mounted.length > 0)
            return;
        const orphaned = justLeft;
        // A page's `onMount` runs before that of a host further down its layout.
        setTimeout(() => {
            if (mounted.length > 0 || !queued.includes(question))
                return;
            queued = questions = queued.filter((other) => other !== question);
            if (orphaned)
                return question.resolve(false);
            signal?.removeEventListener('abort', withdraw);
            reject(homeless());
        });
    });
}
export const confirmQueue = {
    /** What the host with this id is to show. */
    first: (host) => (hosts[0] === host ? questions[0] : undefined),
    answer(question, confirmed) {
        if (queued[0] !== question)
            return;
        queued = questions = queued.slice(1);
        question.resolve(confirmed);
    },
    /** Adds a host. What it returns removes it, and answers false to what it was showing. */
    host(id) {
        mounted = hosts = [...mounted, id];
        return () => {
            const drew = mounted[0] === id;
            mounted = hosts = mounted.filter((host) => host !== id);
            if (mounted.length === 0) {
                justLeft = true;
                queueMicrotask(() => (justLeft = false));
            }
            if (!drew)
                return;
            const left = queued;
            queued = questions = [];
            for (const question of left)
                question.resolve(false);
        };
    }
};
