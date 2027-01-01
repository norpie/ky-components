/**
 * For a control whose action is running, around a spinner marked `data-spinner`. The label stays in
 * place, unseen, so that the width holds and the name is still read. Forced colours paint the text
 * whatever its fill, so it shows there in place of the spinner.
 */
export const waiting = 'relative cursor-progress not-forced-colors:[-webkit-text-fill-color:transparent] not-forced-colors:[&>:not([data-spinner])]:opacity-0';
// For the capture phase, so that it also comes before the caller's own handlers. Enter in a form's
// field arrives here too, as a click on its submit button.
export function ignorePress(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
}
/**
 * A capture handler that runs `ignore` while busy and the caller's own handler otherwise. It stays on
 * the element: swapping handlers as `busy` changes makes Svelte 5.45 throw on a quick second press.
 */
export function whileBusy(busy, handler, ignore = ignorePress) {
    return function (event) {
        if (busy())
            ignore(event);
        else
            handler()?.call(this, event);
    };
}
