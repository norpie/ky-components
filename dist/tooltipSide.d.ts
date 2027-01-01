export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';
export declare function setTooltipSide(side: () => TooltipSide): void;
export declare function getTooltipSide(): (() => TooltipSide) | undefined;
