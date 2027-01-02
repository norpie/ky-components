import { type Snippet } from 'svelte';
import type { CommandItem } from './types.js';
declare function $$render<I extends CommandItem>(): {
    props: {
        /** The commands that match what is typed, in the order shown. */
        items: I[];
        /** Enter or a press on a row. `complete` puts the command in the box, as Tab does. */
        onrun: (item: I, complete: () => void) => void;
        /** In place of putting `/name`, and a space where there are `args`, in the box. */
        oncomplete?: (item: I) => void;
        /** Said when there are no items, such as that there is no such command. */
        empty?: string | null;
        /** Shows `loadingText` while there are no items. */
        loading?: boolean;
        loadingText?: string;
        /** The list's accessible name. */
        label?: string;
        /** Draws what is in one row, in place of its name, arguments, note and reason. */
        row?: Snippet<[I]>;
        class?: string;
    };
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<I extends CommandItem> {
    props(): ReturnType<typeof $$render<I>>['props'];
    events(): ReturnType<typeof $$render<I>>['events'];
    slots(): ReturnType<typeof $$render<I>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <I extends CommandItem>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<I>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<I>['props']>, ReturnType<__sveltets_Render<I>['events']>, ReturnType<__sveltets_Render<I>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<I>['bindings']>;
    } & ReturnType<__sveltets_Render<I>['exports']>;
    <I extends CommandItem>(internal: unknown, props: ReturnType<__sveltets_Render<I>['props']> & {}): ReturnType<__sveltets_Render<I>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const CommandMenu: $$IsomorphicComponent;
type CommandMenu<I extends CommandItem> = InstanceType<typeof CommandMenu<I>>;
export default CommandMenu;
