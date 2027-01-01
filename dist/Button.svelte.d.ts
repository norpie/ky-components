import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
declare function $$render<Href extends string | undefined = undefined>(): {
    props: {
        /** The label. A long one wraps between words; `class="wrap-anywhere"` breaks inside them too. */
        children: Snippet;
        /**
         * `danger` is for an action that destroys or overwrites something, and `danger-solid` for the
         * button that confirms it; `sell` is an order side. `overlay` is for a control on a picture or
         * a video. `ghost` shows no edge, so under text its label starts further in: `-ml-3.25` lines it
         * up, and `-ml-2.25` at size `sm`.
         */
        variant?: "primary" | "secondary" | "ghost" | "buy" | "sell" | "warning" | "danger" | "danger-solid" | "overlay";
        /** `sm` is for dense rows and toolbars. */
        size?: "md" | "sm";
        /** Renders a link with the button's look, which then takes the attributes of an `<a>`. */
        href?: Href;
        /** A disabled link has no `href`, so it can't be followed or focused. */
        disabled?: boolean | null;
        /**
         * The action is running: a spinner takes the label's place, the button keeps its width and
         * colour, and clicks do nothing. It keeps its focus too, which `disabled` would drop.
         */
        busy?: boolean;
        /**
         * Announced while busy. Pass `busy` from the start, as `false`, so that the region that announces
         * it is already there.
         */
        busyText?: string;
    } & (Href extends string ? HTMLAnchorAttributes : HTMLButtonAttributes);
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<Href extends string | undefined = undefined> {
    props(): ReturnType<typeof $$render<Href>>['props'];
    events(): ReturnType<typeof $$render<Href>>['events'];
    slots(): ReturnType<typeof $$render<Href>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <Href extends string | undefined = undefined>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<Href>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<Href>['props']>, ReturnType<__sveltets_Render<Href>['events']>, ReturnType<__sveltets_Render<Href>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<Href>['bindings']>;
    } & ReturnType<__sveltets_Render<Href>['exports']>;
    <Href extends string | undefined = undefined>(internal: unknown, props: ReturnType<__sveltets_Render<Href>['props']> & {}): ReturnType<__sveltets_Render<Href>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const Button: $$IsomorphicComponent;
type Button<Href extends string | undefined = undefined> = InstanceType<typeof Button<Href>>;
export default Button;
