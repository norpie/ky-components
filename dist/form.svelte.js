function defaultMessage(error) {
    return (error instanceof Error && error.message) || 'Something went wrong. Try again.';
}
/** The state of a form. */
export function createForm(options = {}) {
    let busy = $state(false);
    // What `run` goes by. Reading `busy` would rerun an effect that calls it, and a cleanup would read the
    // value from before the flush.
    let running = false;
    let error = $state.raw(null);
    let message = $state(null);
    let messages = $state.raw({});
    function place(at) {
        messages = at;
        const drawn = options.fields;
        const lost = drawn ? Object.keys(at).filter((key) => !drawn.includes(key)) : [];
        const sentences = lost.map((key) => at[key]);
        message = sentences.filter((text, i) => sentences.indexOf(text) === i).join(' ') || null;
    }
    function clear() {
        error = null;
        message = null;
        messages = {};
    }
    function fail(thrown) {
        error = thrown;
        const found = options.fieldOf?.(thrown);
        const sentence = () => (options.messageOf ?? defaultMessage)(thrown);
        const at = typeof found === 'string' && found ? { [found]: sentence() } : found;
        if (at && typeof at === 'object' && Object.keys(at).length > 0)
            place({ ...at });
        else
            message = sentence();
    }
    return {
        get busy() {
            return busy;
        },
        get error() {
            return error;
        },
        get message() {
            return message;
        },
        field(key) {
            return Object.hasOwn(messages, key) ? messages[key] : undefined;
        },
        async run(action) {
            if (running)
                return { ok: false };
            clear();
            running = busy = true;
            try {
                return { ok: true, value: await action() };
            }
            catch (thrown) {
                fail(thrown);
                return { ok: false };
            }
            finally {
                running = busy = false;
            }
        },
        check(checks) {
            const failed = Object.entries(checks).filter((entry) => Boolean(entry[1]));
            error = null;
            place(Object.fromEntries(failed));
            return failed.length === 0;
        },
        clear
    };
}
