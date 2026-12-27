import { untrack } from 'svelte';
import type { LoadPhase } from './types.js';

/** What a failed read means, as `classify` tells `load`. */
export interface LoadFailure {
	/** `loading` is a server that says "not yet": the data stays and polling goes on. */
	phase: LoadPhase;
	/** The sentence to show. Without one the reader of `failure` words it. */
	message?: string | null;
	/** Seconds to wait before polling again after `limited`. */
	retryAfter?: number | null;
	/** Ends the polling until an input changes or `reload` is called. */
	stop?: boolean;
}

/** Where a read stands. */
export interface Loaded<T> {
	readonly phase: LoadPhase;
	/** The last answer, and null whenever the phase is a failure. */
	readonly data: T | null;
	/** The sentence for the last failed read, also when the data was kept. */
	readonly failure: string | null;
	/** What the last failed read threw. */
	readonly error: unknown;
	/** The data shown is older than a read that failed. */
	readonly stale: boolean;
	/** Reads again with phase `loading`, keeping the data until the answer. */
	reload(): Promise<void>;
	/** Puts an answer in place, as after a save, and drops a read in flight. */
	set(data: T): void;
}

export interface LoadOptions<T> {
	/** A phase means: don't read, drop the data and show this. Reactive. */
	hold?: () => LoadPhase | null | undefined | false;
	/** Keep the data on screen while a changed input is read. */
	keep?: boolean;
	/**
	 * Milliseconds between a finished read and the next. A function is given the data. Without a
	 * number there is no polling. Reactive.
	 */
	every?: number | ((data: T | null) => number | null | false | undefined);
	/**
	 * Whose failure leaves the data on screen: a poll's, any read's or none's. Defaults to `polls`.
	 * The data of an input that has since changed never stays.
	 */
	keepStale?: 'polls' | 'always' | 'never';
	/** What an error means. Defaults to `classifyLoadError`. */
	classify?: (error: unknown) => LoadFailure;
}

/** Seconds polls pause after `limited` without a `retryAfter`. */
const DEFAULT_HOLD = 10;

// `setTimeout` fires at once for anything longer.
const LONGEST_TIMEOUT = 2 ** 31 - 1;

/**
 * The default `classify` of `load`. It reads `status`, `message` and `retryAfter` off the error.
 * The message is used only with a numeric `status`: a `fetch` that got no answer rejects in the
 * browser's own words.
 */
export function classifyLoadError(error: unknown): LoadFailure {
	const { status, message, retryAfter } = (
		typeof error === 'object' && error !== null ? error : {}
	) as { status?: unknown; message?: unknown; retryAfter?: unknown };
	const phases: Partial<Record<number, LoadPhase>> = {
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

function finite(value: unknown): value is number {
	return Number.isFinite(value);
}

/**
 * Runs `read` now and whenever a reactive value it reads changes, and can poll. Call it while a
 * component is being set up. The component's end aborts the read.
 *
 * Svelte tracks `read` only up to its first `await`, so use route params and other inputs before
 * that.
 */
export function load<T>(
	read: (signal: AbortSignal) => Promise<T>,
	options: LoadOptions<T> = {}
): Loaded<T> {
	let phase = $state<LoadPhase>('loading');
	let data = $state.raw<T | null>(null);
	let failure = $state<string | null>(null);
	let error = $state.raw<unknown>(null);
	let stale = $state(false);
	const held = $derived(options.hold?.() || null);
	const interval = $derived(
		typeof options.every === 'function' ? options.every(data) : options.every
	);

	let controller: AbortController | null = null;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let running = false;
	/** `data` is an answer for the present inputs. Apart from `data`, since null can be an answer. */
	let answered = false;
	let finished: number | undefined;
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

	function succeed(answer: T) {
		data = answer;
		answered = true;
		failure = null;
		error = null;
		stale = false;
		phase = 'ready';
	}

	function fail(thrown: unknown, quiet: boolean) {
		const result = (options.classify ?? classifyLoadError)(thrown);
		if (result.stop) stopped = true;
		if (result.phase === 'loading') {
			phase = 'loading';
			return;
		}
		if (result.phase === 'limited') {
			const seconds = finite(result.retryAfter) ? result.retryAfter : DEFAULT_HOLD;
			limitedUntil = Date.now() + seconds * 1000;
		}
		const keepStale = options.keepStale ?? 'polls';
		const kept =
			answered &&
			(result.phase === 'failed' || result.phase === 'limited') &&
			(keepStale === 'always' || (keepStale === 'polls' && quiet));
		if (!kept) clear();
		failure = result.message ?? null;
		error = thrown;
		stale = kept;
		phase = kept ? 'ready' : result.phase;
	}

	async function settle(own: AbortController, pending: Promise<T>, quiet: boolean) {
		const current = () => controller === own && !own.signal.aborted;
		try {
			const answer = await pending;
			if (!current()) return;
			succeed(answer);
		} catch (thrown) {
			if (!current()) return;
			fail(thrown, quiet);
		}
		running = false;
		finished = Date.now();
		schedule();
	}

	// Only `read` runs tracked, and only when the caller is the effect.
	function run(quiet: boolean): Promise<void> {
		drop();
		const own = new AbortController();
		controller = own;
		running = true;
		if (!quiet) phase = 'loading';
		let pending: Promise<T>;
		try {
			pending = read(own.signal);
		} catch (thrown) {
			pending = Promise.reject(thrown);
		}
		return untrack(() => settle(own, pending, quiet));
	}

	/** Sets the timer for the next poll. `now` is for a document that became visible. */
	function schedule(now = false) {
		clearTimeout(timer);
		const every = untrack(() => interval);
		if (dead || running || stopped || finished === undefined || untrack(() => held)) return;
		if (!every || every < 0 || document.visibilityState === 'hidden') return;
		const wait = Math.max(0, limitedUntil - Date.now(), now ? 0 : finished + every - Date.now());
		if (now && wait === 0) void run(true);
		else timer = setTimeout(() => void run(true), Math.min(wait, LONGEST_TIMEOUT));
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
			if (!options.keep) clear();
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
			if (document.visibilityState === 'hidden') clearTimeout(timer);
			else schedule(true);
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
				if (dead || held) return Promise.resolve();
				stopped = false;
				return run(false);
			});
		},
		set(answer: T) {
			untrack(() => {
				if (dead || held) return;
				drop();
				succeed(answer);
				finished = Date.now();
				schedule();
			});
		}
	};
}
