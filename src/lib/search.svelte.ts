import { untrack } from 'svelte';

export interface SearchOptions {
	/** Milliseconds of no typing before the question is asked. Defaults to 200. */
	delay?: number;
	/** Characters below which nothing is asked. With 0 the empty text is asked too. Defaults to 1. */
	min?: number;
	/** The text to start with, asked at once. */
	initial?: string;
}

/** A search as its text is typed. */
export interface Search<R> {
	/** The text as typed. Setting it asks after the delay. */
	query: string;
	/** The last answer. It stays while the next is on its way. */
	readonly results: R | null;
	/** The text `results` answers. */
	readonly asked: string | null;
	/** A question is waiting out the delay or on its way. */
	readonly loading: boolean;
	/** What the last question threw. */
	readonly error: unknown;
	/** Asks without waiting out the delay, also about the text asked last, as after a filter changed. */
	now(): void;
	clear(): void;
}

/**
 * Asks `ask` about a text as it is typed, debounced, so that only the answer to the last question
 * is used. The text is trimmed. Call it while a component is being set up.
 */
export function createSearch<R>(
	ask: (query: string, signal: AbortSignal) => Promise<R>,
	{ delay = 200, min = 1, initial = '' }: SearchOptions = {}
): Search<R> {
	let query = $state(initial);
	// What is in `query`, which a cleanup would read as it was before the flush.
	let typed = initial;
	let results = $state.raw<R | null>(null);
	let asked = $state<string | null>(null);
	let loading = $state(false);
	let error = $state.raw<unknown>(null);

	let timer: ReturnType<typeof setTimeout> | undefined;
	let controller: AbortController | null = null;
	let flying = false;
	/** The text of the last question, unless it failed. */
	let last: string | null = null;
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

	async function send(text: string) {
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
			if (!current()) return;
			results = answer;
			asked = text;
			error = null;
		} catch (thrown) {
			if (!current()) return;
			results = null;
			asked = null;
			error = thrown;
			last = null;
		}
		flying = false;
		loading = timer !== undefined;
	}

	/** Asks about the text as it stands, now or after `wait`, unless that was the last question. */
	function consider(wait: number) {
		if (dead) return;
		cancel();
		const text = typed.trim();
		if (text.length < min) {
			drop();
			last = null;
			results = null;
			asked = null;
			error = null;
			loading = false;
		} else if (text === last) {
			loading = flying;
		} else if (wait > 0 && text !== '') {
			loading = true;
			timer = setTimeout(() => void send(text), wait);
		} else {
			void send(text);
		}
	}

	$effect(() => {
		untrack(() => {
			if (timer === undefined) consider(0);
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
