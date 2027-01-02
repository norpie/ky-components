import { watchKeyboard } from '../keyboard.js';
/** How much lower than it has been the window is for that to be a keyboard. */
const SHRUNK = 120;
const TEXTLESS = /^(button|checkbox|color|file|hidden|image|radio|range|reset|submit)$/;
function typing() {
    const field = document.activeElement;
    if (field instanceof HTMLInputElement)
        return !field.readOnly && !TEXTLESS.test(field.type);
    if (field instanceof HTMLTextAreaElement)
        return !field.readOnly;
    return field instanceof HTMLElement && field.isContentEditable;
}
/**
 * Reports whether the on-screen keyboard is up, whether it covers the page or shrinks it. Returns
 * what stops it.
 */
export function keyboardUp(report) {
    const coarse = window.matchMedia('(pointer: coarse)');
    // The tallest the window has been at each width, so that a rotated phone is measured anew.
    const tallest = new Map();
    let covered = 0;
    let later;
    function update() {
        const { innerWidth, innerHeight } = window;
        const most = Math.max(innerHeight, tallest.get(innerWidth) ?? 0);
        tallest.set(innerWidth, most);
        report(covered > 0 || (coarse.matches && most - innerHeight >= SHRUNK && typing()));
    }
    // While the focus moves from one field to the next, nothing has it.
    const focus = () => {
        clearTimeout(later);
        later = setTimeout(update);
    };
    update();
    const stop = watchKeyboard((height) => {
        covered = height;
        update();
    });
    window.addEventListener('resize', update);
    window.addEventListener('focusin', focus);
    window.addEventListener('focusout', focus);
    return () => {
        stop?.();
        clearTimeout(later);
        window.removeEventListener('resize', update);
        window.removeEventListener('focusin', focus);
        window.removeEventListener('focusout', focus);
    };
}
