export const themes = ['system', 'dark', 'light'];
/** The key `themeBootScript` reads and this holder writes. Stated once. */
export const THEME_STORAGE_KEY = 'ky-theme';
/**
 * The inline script a host document runs before first paint. It is a string rather than a
 * function because it has to execute in `<head>`, before any module loads — a member who
 * chose light on a dark OS would otherwise see the palette they rejected until the app
 * mounts. Handing it out from here is what keeps the storage key and the `data-theme`
 * contract in one file instead of copied into every host's HTML.
 */
export const themeBootScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;
// No `$app/environment`: this package has no framework, and the only question being asked
// is whether there is a document to write `data-theme` onto.
const browser = typeof document !== 'undefined';
function stored() {
    if (!browser)
        return 'system';
    try {
        const value = localStorage.getItem(THEME_STORAGE_KEY);
        return value === 'dark' || value === 'light' ? value : 'system';
    }
    catch {
        return 'system';
    }
}
// `themeBootScript` has already applied this to the document; reading it back here keeps a
// theme menu's checked state agreeing with what is on screen.
let current = $state(stored());
/**
 * The member's colour scheme choice. There is one holder so that a theme menu and anything
 * else that follows the scheme, such as toasts, read the same value.
 *
 * The palettes in `themes/` resolve through `light-dark()`, so this sets `color-scheme`
 * by way of `data-theme` and nothing else has to know that attribute's name.
 */
export const theme = {
    get current() {
        return current;
    },
    set(next) {
        current = next;
        if (!browser)
            return;
        if (next === 'system')
            delete document.documentElement.dataset.theme;
        else
            document.documentElement.dataset.theme = next;
        try {
            if (next === 'system')
                localStorage.removeItem(THEME_STORAGE_KEY);
            else
                localStorage.setItem(THEME_STORAGE_KEY, next);
        }
        catch {
            // Storage denied; the choice holds for this session and is forgotten on reload.
        }
    }
};
