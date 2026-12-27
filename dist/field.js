import { getContext, setContext } from 'svelte';
const key = Symbol('ky-field');
export function setField(state) {
    setContext(key, state);
}
export function getField() {
    return getContext(key);
}
export function fieldAria(field, own) {
    return {
        'aria-invalid': (own['aria-invalid'] ?? field?.invalid),
        'aria-describedby': own['aria-describedby'] ?? field?.describedby
    };
}
export const invalidLook = 'aria-[invalid=true]:border-red aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-inset aria-[invalid=true]:ring-red';
export const invalidWithin = 'has-[[aria-invalid=true]]:border-red has-[[aria-invalid=true]]:ring-1 has-[[aria-invalid=true]]:ring-inset has-[[aria-invalid=true]]:ring-red';
