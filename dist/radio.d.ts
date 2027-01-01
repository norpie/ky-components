export interface RadioEntry {
    id: string;
    value: string;
    element: HTMLElement;
}
export interface RadioGroupState {
    /** For an enabled radio. Returns what takes it out again. */
    register(radio: RadioEntry): () => void;
    /** The id of the radio that Tab reaches. Unset until one has registered. */
    readonly tabStop: string | undefined;
    readonly invalid: boolean;
    focused(id: string | undefined): void;
}
export declare function setRadioGroup(state: RadioGroupState): void;
/** Undefined only outside a group, where bits-ui throws its own error. */
export declare function getRadioGroup(): RadioGroupState | undefined;
