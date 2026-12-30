import { untrack } from 'svelte';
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
}

export interface Question {
	options: ConfirmOptions;
	resolve: (confirmed: boolean) => void;
}

let questions = $state.raw<Question[]>([]);
// The first one mounted draws the questions, so that a second can't draw them again.
let hosts = $state.raw<symbol[]>([]);

/**
 * Asks the reader and resolves to true for the confirm button, false for every other way of closing.
 * Questions asked together are shown one at a time. A `ConfirmHost` has to be mounted.
 */
export function confirm(options: ConfirmOptions): Promise<boolean> {
	return untrack(() => {
		const homeless = () =>
			new Error('confirm() needs a <ConfirmHost />: mount one near the root of the app.');
		// On a server the queue would be shared by every request.
		if (typeof window === 'undefined') return Promise.reject(homeless());
		return new Promise<boolean>((resolve, reject) => {
			const question = { options, resolve };
			questions = [...questions, question];
			if (hosts.length > 0) return;
			// A page's `onMount` runs before that of a host further down its layout.
			setTimeout(() => {
				if (hosts.length > 0 || !questions.includes(question)) return;
				questions = questions.filter((other) => other !== question);
				reject(homeless());
			});
		});
	});
}

export const confirmQueue = {
	/** What the host with this id is to show. */
	first: (host: symbol) => (hosts[0] === host ? questions[0] : undefined),
	answer(question: Question, confirmed: boolean) {
		if (questions[0] !== question) return;
		questions = questions.slice(1);
		question.resolve(confirmed);
	},
	/** Adds a host. What it returns removes it, and answers false to what it was showing. */
	host(id: symbol) {
		hosts = [...hosts, id];
		return () => {
			const drew = hosts[0] === id;
			hosts = hosts.filter((host) => host !== id);
			if (!drew) return;
			const left = questions;
			questions = [];
			for (const question of left) question.resolve(false);
		};
	}
};
