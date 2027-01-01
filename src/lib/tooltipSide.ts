import { getContext, setContext } from 'svelte';

export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';

const key = Symbol('tooltipSide');

export function setTooltipSide(side: () => TooltipSide) {
	setContext(key, side);
}

export function getTooltipSide() {
	return getContext<(() => TooltipSide) | undefined>(key);
}
