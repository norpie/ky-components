/**
 * The rail button's appearance, shared by `IconButton` and by any bits-ui trigger that
 * has to render its own element — the theme menu's, which cannot nest inside a button.
 */
export declare function iconButtonClass(options?: {
    active?: boolean;
    showLabel?: boolean;
    size?: 'sm' | 'md' | 'lg';
    /** For a link, which `:disabled` never matches. */
    disabled?: boolean;
}): string;
