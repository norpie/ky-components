import { untrack } from 'svelte';
/**
 * Asks `ask` about a text as it is typed, debounced, so that only the answer to the last question
 * is used. The text is trimmed. Call it while a component is being set up.
 */
export function createSearch(ask, { delay = 200, min = 1, initial = '' } = {}) {
    let query = $state(initial);
    // What is in `query`, which a cleanup would read as it was before the flush.
    let typed = initial;
    let results = $state.raw(null);
    let asked = $state(null);
    let loading = $state(false);
    let error = $state.raw(null);
    let timer;
    let controller = null;
    let flying = false;
    /** The text of the last question, unless it failed. */
    let last = null;
    let dead = false;
    function cancel() {
        clearTimeout(timer);
        timer = undefined;
    }
    function drop() {
        controller?.abort();
        controller = null;
        flying = false;
    }
    async function send(text) {
        cancel();
        drop();
        const own = new AbortController();
        controller = own;
        flying = true;
        loading = true;
        last = text;
        const current = () => controller === own && !own.signal.aborted;
        try {
            const answer = await ask(text, own.signal);
            if (!current())
                return;
            results = answer;
            asked = text;
            error = null;
        }
        catch (thrown) {
            if (!current())
                return;
            results = null;
            asked = null;
            error = thrown;
            last = null;
        }
        flying = false;
        loading = timer !== undefined;
    }
    /** Asks about the text as it stands, now or after `wait`, unless that was the last question. */
    function consider(wait) {
        if (dead)
            return;
        cancel();
        const text = typed.trim();
        if (text.length < min) {
            drop();
            last = null;
            results = null;
            asked = null;
            error = null;
            loading = false;
        }
        else if (text === last) {
            loading = flying;
        }
        else if (wait > 0 && text !== '') {
            loading = true;
            timer = setTimeout(() => void send(text), wait);
        }
        else {
            void send(text);
        }
    }
    $effect(() => {
        untrack(() => {
            if (timer === undefined)
                consider(0);
        });
        return () => {
            dead = true;
            cancel();
            drop();
        };
    });
    return {
        get query() {
            return query;
        },
        set query(next) {
            untrack(() => {
                typed = query = next;
                consider(delay);
            });
        },
        get results() {
            return results;
        },
        get asked() {
            return asked;
        },
        get loading() {
            return loading;
        },
        get error() {
            return error;
        },
        now() {
            untrack(() => {
                last = null;
                consider(0);
            });
        },
        clear() {
            untrack(() => {
                typed = query = '';
                consider(delay);
            });
        }
    };
}
