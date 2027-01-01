import { getContext, setContext } from 'svelte';

/** Which message is selected, so that one at a time shows its actions on a touch screen. */
export interface Selection {
	readonly selected: string | undefined;
	select(id: string | undefined): void;
}

const key = Symbol('ky-chat-selection');

export function provideSelection(selection: Selection): void {
	setContext(key, selection);
}

export function useSelection(): Selection | undefined {
	return getContext<Selection | undefined>(key);
}
