import { getContext, setContext } from 'svelte';
const key = Symbol('ky-composer');
export function setComposer(composer) {
    setContext(key, composer);
}
export function getComposer() {
    return getContext(key);
}
export function hasFiles(event) {
    return event.dataTransfer?.types.includes('Files') ?? false;
}
