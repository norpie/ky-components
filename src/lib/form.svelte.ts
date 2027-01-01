export interface FormOptions {
	/**
	 * The field an error belongs to: its key, or a message for each of several. Nothing when the
	 * error is about the form as a whole.
	 */
	fieldOf?: (error: unknown) => string | Record<string, string> | null | undefined;
	/** The sentence for an error. Defaults to the message of an `Error`. */
	messageOf?: (error: unknown) => string;
	/** The fields the form draws. A message for any other is shown at the form, so none is lost. */
	fields?: string[];
}

/** Whether one form is sending, and what went wrong. */
export interface Form {
	readonly busy: boolean;
	/** What the last `run` threw. */
	readonly error: unknown;
	/** The sentence for the form as a whole. */
	readonly message: string | null;
	/** The message for one field. */
	field(key: string): string | undefined;
	/**
	 * Clears the old messages and runs `action`, keeping its failure. `ok` says that it succeeded, and
	 * `value` is what it returned. While one is running, another is not run and is not `ok`. An effect
	 * that calls this isn't rerun when the run ends, so one that saves edits has to read `form.busy`
	 * itself, and `form.error`, or a failing save repeats.
	 */
	run<R>(action: () => Promise<R>): Promise<{ ok: true; value: R } | { ok: false }>;
	/** Shows the app's own checks, each a message or nothing. True when there are none. */
	check(messages: Record<string, string | false | null | undefined>): boolean;
	clear(): void;
}

function defaultMessage(error: unknown): string {
	return (error instanceof Error && error.message) || 'Something went wrong. Try again.';
}

/** The state of a form. */
export function createForm(options: FormOptions = {}): Form {
	let busy = $state(false);
	// What `run` goes by. Reading `busy` would rerun an effect that calls it, and a cleanup would read the
	// value from before the flush.
	let running = false;
	let error = $state.raw<unknown>(null);
	let message = $state<string | null>(null);
	let messages = $state.raw<Record<string, string>>({});

	function place(at: Record<string, string>) {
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

	function fail(thrown: unknown) {
		error = thrown;
		const found = options.fieldOf?.(thrown);
		const sentence = () => (options.messageOf ?? defaultMessage)(thrown);
		const at = typeof found === 'string' && found ? { [found]: sentence() } : found;
		if (at && typeof at === 'object' && Object.keys(at).length > 0) place({ ...at });
		else message = sentence();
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
			if (running) return { ok: false };
			clear();
			running = busy = true;
			try {
				return { ok: true, value: await action() };
			} catch (thrown) {
				fail(thrown);
				return { ok: false };
			} finally {
				running = busy = false;
			}
		},
		check(checks) {
			const failed = Object.entries(checks).filter((entry): entry is [string, string] =>
				Boolean(entry[1])
			);
			error = null;
			place(Object.fromEntries(failed));
			return failed.length === 0;
		},
		clear
	};
}
