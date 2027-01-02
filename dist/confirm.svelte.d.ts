import type { DialogAttributes } from './dialog.js';
export interface ConfirmOptions {
    /** The question: "Delete this record?" */
    title: string;
    /** What confirming does, and whether it can be undone. */
    description?: string;
    /** Of the confirm button, naming what it does: "Delete record". */
    confirmLabel: string;
    cancelLabel?: string;
    /** The confirm button's look, `danger` if left out. */
    variant?: 'danger' | 'primary';
    /** For the dialog's element, such as a `data-testid`. */
    attributes?: DialogAttributes;
    /** Takes the question away when it aborts, for when what it asks about is gone. The answer is then false. */
    signal?: AbortSignal;
}
export interface Question {
    options: ConfirmOptions;
    resolve: (confirmed: boolean) => void;
}
/**
 * Asks the reader and resolves to true for the confirm button, false for every other way of closing.
 * Questions asked together are shown one at a time. A `ConfirmHost` has to be mounted.
 */
export declare function confirm(options: ConfirmOptions): Promise<boolean>;
export declare const confirmQueue: {
    /** What the host with this id is to show. */
    first: (host: symbol) => Question | undefined;
    answer(question: Question, confirmed: boolean): void;
    /** Adds a host. What it returns removes it, and answers false to what it was showing. */
    host(id: symbol): () => void;
};
