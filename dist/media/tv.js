import { getContext, setContext } from 'svelte';
const key = Symbol('tv');
export const setTv = (tv) => setContext(key, tv);
export const getTv = () => getContext(key);
