import { type Component } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import { type TooltipSide } from './tooltipSide.js';
import type { IconProps, SidebarCountTone } from './types.js';
declare function $$render<Href extends string | undefined = undefined>(): {
    props: {
        label: string;
        icon: Component<IconProps>;
        active?: boolean;
        showLabel?: boolean;
        disabled?: boolean;
        /** `sm` and `md` are as tall as `Button`'s two sizes. */
        size?: "sm" | "md" | "lg";
        /** `overlay` is for a button on a picture or a video. */
        variant?: "ghost" | "overlay";
        round?: boolean;
        /**
         * The action is running: a spinner takes the icon's place and clicks do nothing. The button
         * keeps its focus, which `disabled` would drop.
         */
        busy?: boolean;
        /**
         * Announced while busy. Pass `busy` from the start, as `false`, so that the region that
         * announces it is already there.
         */
        busyText?: string;
        /** Renders a link with the button's look, which then takes the attributes of an `<a>`. */
        href?: Href;
        /**
         * Shown on the icon when above zero, up to 99+. The full number is in the accessible name and
         * the tooltip.
         */
        count?: number;
        /** What is counted. `unread` makes the name "Alerts, 3 unread". */
        countLabel?: string;
        /**
         * `attention` for a count that asks for action, such as items waiting for review, and
         * `critical` for one that reports a failure.
         */
        countTone?: SidebarCountTone;
        /** Merged onto the button after the base classes, so a caller's utilities win. */
        class?: string;
        /**
         * Keep the tooltip open after a click. bits-ui closes it on a trigger click, which
         * would hide a label that changes in response, such as "Copied".
         */
        keepTooltipOnClick?: boolean;
        /** Without it, `bottom` in `AppShell`'s top bar and `right` everywhere else. */
        tooltipSide?: TooltipSide;
        /**
         * Whether the tooltip is showing. Named for the tooltip because an icon button that opens
         * something says so through `aria-expanded`.
         */
        tooltipOpen?: boolean;
    } & (Href extends string ? Omit<HTMLAnchorAttributes, "children" | "aria-label"> : Omit<HTMLButtonAttributes, "children" | "aria-label">);
    exports: {};
    bindings: "tooltipOpen";
    slots: {};
    events: {};
};
declare class __sveltets_Render<Href extends string | undefined = undefined> {
    props(): ReturnType<typeof $$render<Href>>['props'];
    events(): ReturnType<typeof $$render<Href>>['events'];
    slots(): ReturnType<typeof $$render<Href>>['slots'];
    bindings(): "tooltipOpen";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <Href extends string | undefined = undefined>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<Href>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<Href>['props']>, ReturnType<__sveltets_Render<Href>['events']>, ReturnType<__sveltets_Render<Href>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<Href>['bindings']>;
    } & ReturnType<__sveltets_Render<Href>['exports']>;
    <Href extends string | undefined = undefined>(internal: unknown, props: ReturnType<__sveltets_Render<Href>['props']> & {}): ReturnType<__sveltets_Render<Href>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const IconButton: $$IsomorphicComponent;
type IconButton<Href extends string | undefined = undefined> = InstanceType<typeof IconButton<Href>>;
export default IconButton;
