/**
 * For a control whose action is running, around a spinner marked `data-spinner`. The label stays in
 * place, unseen, so that the width holds and the name is still read. Forced colours paint the text
 * whatever its fill, so it shows there in place of the spinner.
 */
export declare const waiting = "relative cursor-progress not-forced-colors:[-webkit-text-fill-color:transparent] not-forced-colors:[&>:not([data-spinner])]:opacity-0";
export declare function ignorePress(event: Event): void;
