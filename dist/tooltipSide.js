import { getContext, setContext } from 'svelte';
const key = Symbol('tooltipSide');
export function setTooltipSide(side) {
    setContext(key, side);
}
export function getTooltipSide() {
    return getContext(key);
}
