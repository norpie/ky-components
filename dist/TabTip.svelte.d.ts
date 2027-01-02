import type { Snippet } from 'svelte';
type Attributes = Record<string, unknown>;
interface Props {
    /** Whether this tab can have a tooltip at all, which needs a `TooltipProvider`. */
    tip: boolean;
    /** Whether its label is hidden now. The element stays the same one either way. */
    shown: boolean;
    label: string;
    attributes: Attributes;
    element: Snippet<[Attributes]>;
}
declare const TabTip: import("svelte").Component<Props, {}, "">;
type TabTip = ReturnType<typeof TabTip>;
export default TabTip;
