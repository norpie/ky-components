import { getContext, setContext } from 'svelte';

export interface RadioEntry {
	id: string;
	value: string;
	element: HTMLElement;
}

export interface RadioGroupState {
	/** For an enabled radio. Returns what takes it out again. */
	register(radio: RadioEntry): () => void;
	/** The id of the radio that Tab reaches. Unset until one has registered. */
	readonly tabStop: string | undefined;
	readonly invalid: boolean;
	focused(id: string | undefined): void;
}

const key = Symbol('ky-radio-group');

export function setRadioGroup(state: RadioGroupState): void {
	setContext(key, state);
}

/** Undefined only outside a group, where bits-ui throws its own error. */
export function getRadioGroup(): RadioGroupState | undefined {
	return getContext<RadioGroupState | undefined>(key);
}
