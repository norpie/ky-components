interface OverlayOptions {
    open: () => boolean;
    close: () => void;
    /** Whether this overlay may take the sheet's form on a phone. */
    sheet: () => boolean;
    /** Whether Back closes it. */
    history: () => boolean;
    /** Where Back closes it: as a `sheet` (the default), on a phone in any form, or everywhere. */
    backs?: 'sheet' | 'touch' | 'always';
}
/** What an overlay shares: the form it opens in, and its place on the back stack. */
export declare function createOverlay(options: OverlayOptions): {
    readonly sheet: boolean;
    /**
     * The key of the portal. It changes when the overlay opens over a dialog that comes later in the
     * document, since a portal stays where it was mounted, and dialogs are stacked in that order.
     */
    readonly place: number;
    /** Attached to an element in the portal, to know where that is. */
    mark(node: Element): () => void;
};
export {};
