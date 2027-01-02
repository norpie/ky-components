/** Which message is selected, so that one at a time shows its actions on a touch screen. */
export interface Selection {
    readonly selected: string | undefined;
    select(id: string | undefined): void;
}
export declare function provideSelection(selection: Selection): void;
export declare function useSelection(): Selection | undefined;
