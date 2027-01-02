import { untrack } from 'svelte';
/** Seconds polls pause after `limited` without a `retryAfter`. */
const DEFAULT_HOLD = 10;
// `setTimeout` fires at once for anything longer.
const LONGEST_TIMEOUT = 2 ** 31 - 1;
/**
 * The default `classify` of `load`. It reads `status`, `message` and `retryAfter` off the error.
 * The message is used only with a numeric `status`: a `fetch` that got no answer rejects in the
 * browser's own words.
 */
export function classifyLoadError(error) {
    const { status, message, retryAfter } = (typeof error === 'object' && error !== null ? error : {});
    const phases = {
        401: 'signed-out',
        403: 'forbidden',
        404: 'missing',
        429: 'limited'
    };
    const answered = typeof status === 'number';
    return {
        phase: (answered && phases[status]) || 'failed',
        message: answered && typeof message === 'string' && message ? message : null,
        retryAfter: finite(retryAfter) ? retryAfter : null
    };
}
function finite(value) {
    return Number.isFinite(value);
}
/**
 * Runs `read` now and whenever a reactive value it reads changes, and can poll. Call it while a
 * component is being set up. The component's end aborts the read.
 *
 * Svelte tracks `read` only up to its first `await`, so use route params and other inputs before
 * that.
 */
export function load(read, options = {}) {
    let phase = $state('loading');
    let data = $state.raw(null);
    let failure = $state(null);
    let error = $state.raw(null);
    let stale = $state(false);
    const held = $derived(options.hold?.() || null);
    const interval = $derived(typeof options.every === 'function' ? options.every(data) : options.every);
    let controller = null;
    let timer;
    let running = false;
    /** `data` is an answer for the present inputs. Apart from `data`, since null can be an answer. */
    let answered = false;
    let finished;
    let limitedUntil = 0;
    let stopped = false;
    let dead = false;
    function drop() {
        controller?.abort();
        controller = null;
        running = false;
        clearTimeout(timer);
    }
    function clear() {
        data = null;
        answered = false;
        failure = null;
        error = null;
        stale = false;
    }
    function succeed(answer) {
        data = answer;
        answered = true;
        failure = null;
        error = null;
        stale = false;
        phase = 'ready';
    }
    function fail(thrown, quiet) {
        const result = (options.classify ?? classifyLoadError)(thrown);
        if (result.stop)
            stopped = true;
        if (result.phase === 'loading') {
            phase = 'loading';
            return;
        }
        if (result.phase === 'limited') {
            const seconds = finite(result.retryAfter) ? result.retryAfter : DEFAULT_HOLD;
            limitedUntil = Date.now() + seconds * 1000;
        }
        const keepStale = options.keepStale ?? 'polls';
        const kept = answered &&
            (result.phase === 'failed' || result.phase === 'limited') &&
            (keepStale === 'always' || (keepStale === 'polls' && quiet));
        if (!kept)
            clear();
        failure = result.message ?? null;
        error = thrown;
        stale = kept;
        phase = kept ? 'ready' : result.phase;
    }
    async function settle(own, pending, quiet) {
        const current = () => controller === own && !own.signal.aborted;
        try {
            const answer = await pending;
            if (!current())
                return;
            succeed(answer);
        }
        catch (thrown) {
            if (!current())
                return;
            fail(thrown, quiet);
        }
        running = false;
        finished = Date.now();
        schedule();
    }
    // Only `read` runs tracked, and only when the caller is the effect.
    function run(quiet) {
        drop();
        const own = new AbortController();
        controller = own;
        running = true;
        if (!quiet)
            phase = 'loading';
        let pending;
        try {
            pending = read(own.signal);
        }
        catch (thrown) {
            pending = Promise.reject(thrown);
        }
        return untrack(() => settle(own, pending, quiet));
    }
    /** Sets the timer for the next poll. `now` is for a document that became visible. */
    function schedule(now = false) {
        clearTimeout(timer);
        const every = untrack(() => interval);
        if (dead || running || stopped || finished === undefined || untrack(() => held))
            return;
        if (!every || every < 0 || document.visibilityState === 'hidden')
            return;
        const wait = Math.max(0, limitedUntil - Date.now(), now ? 0 : finished + every - Date.now());
        if (now && wait === 0)
            void run(true);
        else
            timer = setTimeout(() => void run(true), Math.min(wait, LONGEST_TIMEOUT));
    }
    $effect(() => {
        if (held) {
            untrack(() => {
                clear();
                phase = 'loading';
            });
            return;
        }
        untrack(() => {
            stopped = false;
            answered = false;
            if (!options.keep)
                clear();
        });
        void run(false);
        return drop;
    });
    $effect(() => {
        void interval;
        untrack(() => schedule());
    });
    $effect(() => {
        const changed = () => {
            if (document.visibilityState === 'hidden')
                clearTimeout(timer);
            else
                schedule(true);
        };
        document.addEventListener('visibilitychange', changed);
        return () => {
            dead = true;
            drop();
            document.removeEventListener('visibilitychange', changed);
        };
    });
    return {
        get phase() {
            return held ?? phase;
        },
        get data() {
            return held ? null : data;
        },
        get failure() {
            return held ? null : failure;
        },
        get error() {
            return held ? null : error;
        },
        get stale() {
            return held ? false : stale;
        },
        reload() {
            return untrack(() => {
                if (dead || held)
                    return Promise.resolve();
                stopped = false;
                return run(false);
            });
        },
        set(answer) {
            untrack(() => {
                if (dead || held)
                    return;
                drop();
                succeed(answer);
                finished = Date.now();
                schedule();
            });
        }
    };
}
