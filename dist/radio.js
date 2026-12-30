import { getContext, setContext } from 'svelte';
const key = Symbol('ky-radio-group');
export function setRadioGroup(state) {
    setContext(key, state);
}
/** Undefined only outside a group, where bits-ui throws its own error. */
export function getRadioGroup() {
    return getContext(key);
}
