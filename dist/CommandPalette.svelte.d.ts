import { type Snippet } from 'svelte';
import type { PaletteGroup, PaletteItem } from './types.js';
declare function $$render<I extends PaletteItem>(): {
    props: {
        open?: boolean;
        /** What has been typed. Emptied when the palette closes. */
        query?: string;
        /** Shown in the order given: the app does the matching. Item ids are unique across groups. */
        groups: PaletteGroup<I>[];
        /** The accessible name of the dialog and of its input. */
        label?: string;
        placeholder?: string;
        /** A row's content, in place of its icon, label and detail. */
        row?: Snippet<[I]>;
        /**
         * Called when an item is chosen, other than a link opened elsewhere with a modifier held.
         * Returning false keeps the palette open.
         */
        onselect?: (item: I) => boolean | void;
        /**
         * Keys that open and close the palette, such as `mod+k` (Command on a Mac, Control elsewhere).
         * A key without a modifier, such as `/`, is ignored while typing. Null for none.
         */
        shortcut?: string | string[] | null;
        loading?: boolean;
        /** Shown while nothing has been typed. */
        hint?: string;
        /** Shown when what was typed found nothing. */
        empty?: string;
        /** Shown when the search failed, in place of `empty`. */
        error?: string;
        /** The app's own panel, in place of the list. */
        children?: Snippet;
        /** Whether Back closes it on a phone or a touch screen. */
        history?: boolean;
        /** Merged onto the dialog. */
        class?: string;
    };
    exports: {};
    bindings: "open" | "query";
    slots: {};
    events: {};
};
declare class __sveltets_Render<I extends PaletteItem> {
    props(): ReturnType<typeof $$render<I>>['props'];
    events(): ReturnType<typeof $$render<I>>['events'];
    slots(): ReturnType<typeof $$render<I>>['slots'];
    bindings(): "open" | "query";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <I extends PaletteItem>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<I>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<I>['props']>, ReturnType<__sveltets_Render<I>['events']>, ReturnType<__sveltets_Render<I>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<I>['bindings']>;
    } & ReturnType<__sveltets_Render<I>['exports']>;
    <I extends PaletteItem>(internal: unknown, props: ReturnType<__sveltets_Render<I>['props']> & {}): ReturnType<__sveltets_Render<I>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const CommandPalette: $$IsomorphicComponent;
type CommandPalette<I extends PaletteItem> = InstanceType<typeof CommandPalette<I>>;
export default CommandPalette;
