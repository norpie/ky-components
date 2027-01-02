import type { Snippet } from 'svelte';
import { type TooltipSide } from './tooltipSide.js';
type $$ComponentProps = {
    side: TooltipSide;
    children: Snippet;
};
declare const TooltipSideScope: import("svelte").Component<$$ComponentProps, {}, "">;
type TooltipSideScope = ReturnType<typeof TooltipSideScope>;
export default TooltipSideScope;
