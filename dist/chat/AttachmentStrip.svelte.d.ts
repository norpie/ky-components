import type { AttachmentItem } from './types.js';
declare function $$render<I extends AttachmentItem>(): {
    props: {
        items: I[];
        /** Without it the tiles have no remove button. */
        onremove?: (item: I) => void;
        /** Tiles of 64 or 48 px. `sm` is for a message being edited. */
        size?: "md" | "sm";
        /** What went wrong with the attachments, under the strip. */
        error?: string | null;
        /** Without it the error has no dismiss button. */
        ondismiss?: () => void;
        removeLabel?: (item: I) => string;
        dismissLabel?: string;
        /** The line under the strip for a file that failed with a `problem`. */
        problemText?: (item: I) => string;
        /** Said of a tile that is uploading. */
        uploadingLabel?: string;
        /** Said of a tile that failed. */
        failedLabel?: string;
        /** The list's accessible name. */
        label?: string;
        class?: string;
    };
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<I extends AttachmentItem> {
    props(): ReturnType<typeof $$render<I>>['props'];
    events(): ReturnType<typeof $$render<I>>['events'];
    slots(): ReturnType<typeof $$render<I>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <I extends AttachmentItem>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<I>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<I>['props']>, ReturnType<__sveltets_Render<I>['events']>, ReturnType<__sveltets_Render<I>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<I>['bindings']>;
    } & ReturnType<__sveltets_Render<I>['exports']>;
    <I extends AttachmentItem>(internal: unknown, props: ReturnType<__sveltets_Render<I>['props']> & {}): ReturnType<__sveltets_Render<I>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const AttachmentStrip: $$IsomorphicComponent;
type AttachmentStrip<I extends AttachmentItem> = InstanceType<typeof AttachmentStrip<I>>;
export default AttachmentStrip;
