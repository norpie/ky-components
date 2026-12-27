import { getContext, setContext } from 'svelte';

/** What the parts inside a `TvScreen` need of it. */
export interface Tv {
	/** The screen's element, for layers that have to stay inside it. */
	readonly element: HTMLElement | undefined;
}

const key = Symbol('tv');

export const setTv = (tv: Tv) => setContext(key, tv);
export const getTv = () => getContext<Tv | undefined>(key);
