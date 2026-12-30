function isPlain(value) {
    if (typeof value !== 'object' || value === null)
        return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
}
// Not `$state.snapshot`, which copies a `Map` or an instance of a class into something that never
// compares equal to the original.
function copy(value) {
    if (Array.isArray(value))
        return value.map(copy);
    if (value instanceof Date)
        return new Date(value.getTime());
    if (!isPlain(value))
        return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, copy(item)]));
}
function same(a, b) {
    if (Object.is(a, b))
        return true;
    if (a instanceof Date && b instanceof Date)
        return Object.is(a.getTime(), b.getTime());
    if (Array.isArray(a)) {
        return Array.isArray(b) && a.length === b.length && a.every((item, i) => same(item, b[i]));
    }
    if (!isPlain(a) || !isPlain(b))
        return false;
    const keys = Object.keys(a);
    return (keys.length === Object.keys(b).length &&
        keys.every((key) => Object.hasOwn(b, key) && same(a[key], b[key])));
}
/**
 * Keeps a group of fields apart from what is saved, and knows whether they differ, which is what
 * a `SaveBar` shows. For plain objects and arrays of strings, numbers, booleans and dates; anything
 * else in them, such as a `File`, counts as changed only when it is replaced. Start an optional
 * field as `''`, since a missing one differs from one that was typed in and emptied.
 */
export function createDraft(initial) {
    let value = $state(copy(initial));
    let saved = $state.raw(copy(initial));
    const dirty = $derived(!same(value, saved));
    return {
        get value() {
            return value;
        },
        set value(next) {
            value = next;
        },
        get dirty() {
            return dirty;
        },
        reset() {
            value = copy(saved);
        },
        snapshot() {
            return copy(value);
        },
        commit(sent = value) {
            saved = copy(sent);
        },
        load(values) {
            saved = copy(values);
            value = copy(values);
        }
    };
}
