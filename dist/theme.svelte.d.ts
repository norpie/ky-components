export type Theme = 'system' | 'dark' | 'light';
export declare const themes: Theme[];
/** The key `themeBootScript` reads and this holder writes. Stated once. */
export declare const THEME_STORAGE_KEY = "ky-theme";
/**
 * The inline script a host document runs before first paint. It is a string rather than a
 * function because it has to execute in `<head>`, before any module loads — a member who
 * chose light on a dark OS would otherwise see the palette they rejected until the app
 * mounts. Handing it out from here is what keeps the storage key and the `data-theme`
 * contract in one file instead of copied into every host's HTML.
 */
export declare const themeBootScript: string;
/**
 * The member's colour scheme choice. There is one holder so that a theme menu and anything
 * else that follows the scheme, such as toasts, read the same value.
 *
 * The palettes in `themes/` resolve through `light-dark()`, so this sets `color-scheme`
 * by way of `data-theme` and nothing else has to know that attribute's name.
 */
export declare const theme: {
    readonly current: Theme;
    set(next: Theme): void;
};
