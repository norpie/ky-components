import { untrack } from 'svelte';
let questions = $state.raw([]);
// The first one mounted draws the questions, so that a second can't draw them again.
let hosts = $state.raw([]);
/**
 * Asks the reader and resolves to true for the confirm button, false for every other way of closing.
 * Questions asked together are shown one at a time. A `ConfirmHost` has to be mounted.
 */
export function confirm(options) {
    return untrack(() => {
        const homeless = () => new Error('confirm() needs a <ConfirmHost />: mount one near the root of the app.');
        // On a server the queue would be shared by every request.
        if (typeof window === 'undefined')
            return Promise.reject(homeless());
        return new Promise((resolve, reject) => {
            const question = { options, resolve };
            questions = [...questions, question];
            if (hosts.length > 0)
                return;
            // A page's `onMount` runs before that of a host further down its layout.
            setTimeout(() => {
                if (hosts.length > 0 || !questions.includes(question))
                    return;
                questions = questions.filter((other) => other !== question);
                reject(homeless());
            });
        });
    });
}
export const confirmQueue = {
    /** What the host with this id is to show. */
    first: (host) => (hosts[0] === host ? questions[0] : undefined),
    answer(question, confirmed) {
        if (questions[0] !== question)
            return;
        questions = questions.slice(1);
        question.resolve(confirmed);
    },
    /** Adds a host. What it returns removes it, and answers false to what it was showing. */
    host(id) {
        hosts = [...hosts, id];
        return () => {
            const drew = hosts[0] === id;
            hosts = hosts.filter((host) => host !== id);
            if (!drew)
                return;
            const left = questions;
            questions = [];
            for (const question of left)
                question.resolve(false);
        };
    }
};
