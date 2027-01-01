import { getContext, setContext } from 'svelte';
const key = Symbol('ky-chat-selection');
export function provideSelection(selection) {
    setContext(key, selection);
}
export function useSelection() {
    return getContext(key);
}
