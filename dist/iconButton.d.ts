type Options = {
    active?: boolean;
    showLabel?: boolean;
    size?: 'sm' | 'md' | 'lg';
    /** `overlay` is for a button on a picture or a video. */
    variant?: 'ghost' | 'overlay';
    round?: boolean;
    /** For a link, which `:disabled` never matches. */
    disabled?: boolean | null;
};
export declare function iconButtonLook(options?: Options & {
    busy?: boolean;
}): string;
/**
 * The rail button's appearance, shared by `IconButton` and by any bits-ui trigger that
 * has to render its own element — the theme menu's, which cannot nest inside a button.
 */
export declare function iconButtonClass(options?: Options): string;
export {};
