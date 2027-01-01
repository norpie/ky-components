import { untrack } from 'svelte';

/** A copy of a group of fields to edit, beside what is saved. Made by `createDraft`. */
export interface Draft<T extends object> {
	/** The fields as edited. It is deeply reactive, so inputs bind to its properties. */
	value: T;
	/** Whether `value` differs from what is saved. */
	readonly dirty: boolean;
	/** Puts `value` back to what is saved. */
	reset(): void;
	/**
	 * A plain copy of `value`, to send to the server and then give to `commit`. Don't use
	 * `$state.snapshot` for it, which also copies a `File`, `Map` or `Set`, and a copy of one of
	 * those counts as a change.
	 */
	snapshot(): T;
	/**
	 * Takes `sent` as what is now saved. Pass the `snapshot()` taken before the request: what was
	 * typed while it ran then stays, and counts as a change. Without an argument, everything in
	 * `value` counts as saved. In an effect's cleanup `value`, and so `snapshot()`, can still read as it
	 * was before the latest edit: pass values you hold yourself there.
	 */
	commit(sent?: T): void;
	/** Replaces both the saved copy and `value`, such as with the server's answer. */
	load(values: T): void;
}

function isPlain(value: unknown): value is Record<string, unknown> {
	if (typeof value !== 'object' || value === null) return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
}

// Not `$state.snapshot`, which copies a `Map` or an instance of a class into something that never
// compares equal to the original.
function copy<V>(value: V): V {
	if (Array.isArray(value)) return value.map(copy) as V;
	if (value instanceof Date) return new Date(value.getTime()) as V;
	if (!isPlain(value)) return value;
	return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, copy(item)])) as V;
}

function same(a: unknown, b: unknown): boolean {
	if (Object.is(a, b)) return true;
	if (a instanceof Date && b instanceof Date) return Object.is(a.getTime(), b.getTime());
	if (Array.isArray(a)) {
		return Array.isArray(b) && a.length === b.length && a.every((item, i) => same(item, b[i]));
	}
	if (!isPlain(a) || !isPlain(b)) return false;
	const keys = Object.keys(a);
	return (
		keys.length === Object.keys(b).length &&
		keys.every((key) => Object.hasOwn(b, key) && same(a[key], b[key]))
	);
}

/**
 * Keeps a group of fields apart from what is saved, and knows whether they differ, which is what
 * a `SaveBar` shows. For plain objects and arrays of strings, numbers, booleans and dates; anything
 * else in them, such as a `File`, counts as changed only when it is replaced. Start an optional
 * field as `''`, since a missing one differs from one that was typed in and emptied.
 */
export function createDraft<T extends object>(initial: T): Draft<T> {
	let value = $state(copy(initial));
	let saved = $state.raw(copy(initial));
	// What is in `saved`, for `reset`: a cleanup would read the value from before the flush.
	let kept = saved;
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
		// `reset` and `commit` don't follow the draft's own state, so that an effect calling either
		// isn't rerun by a later change to the draft.
		reset() {
			value = copy(kept);
		},
		snapshot() {
			return copy(value);
		},
		commit(sent) {
			kept = saved = sent === undefined ? untrack(() => copy(value)) : copy(sent);
		},
		load(values) {
			kept = saved = copy(values);
			value = copy(values);
		}
	};
}
