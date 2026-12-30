/**
 * Reports how much of the window's height the phone's keyboard covers, which leaves the size of the
 * page and `dvh` alone. Returns what stops it.
 */
export declare function watchKeyboard(report: (height: number) => void): (() => void) | undefined;
