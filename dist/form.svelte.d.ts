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
    run<R>(action: () => Promise<R>): Promise<{
        ok: true;
        value: R;
    } | {
        ok: false;
    }>;
    /** Shows the app's own checks, each a message or nothing. True when there are none. */
    check(messages: Record<string, string | false | null | undefined>): boolean;
    clear(): void;
}
/** The state of a form. */
export declare function createForm(options?: FormOptions): Form;
