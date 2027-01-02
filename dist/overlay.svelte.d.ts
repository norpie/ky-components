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
};
export {};
