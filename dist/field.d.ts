export interface FieldState {
    readonly label: string;
    readonly labelledby: string;
    readonly describedby: string | undefined;
    readonly invalid: true | undefined;
    readonly required: true | undefined;
}
export declare function setField(state: FieldState): void;
export declare function getField(): FieldState | undefined;
export declare function fieldAria(field: FieldState | undefined, own: {
    'aria-invalid'?: unknown;
    'aria-describedby'?: string | null;
}): {
    'aria-invalid': boolean | "true" | "false" | undefined;
    'aria-describedby': string | undefined;
};
export declare const invalidLook = "aria-[invalid=true]:border-red aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-inset aria-[invalid=true]:ring-red";
export declare const invalidWithin = "has-[[aria-invalid=true]]:border-red has-[[aria-invalid=true]]:ring-1 has-[[aria-invalid=true]]:ring-inset has-[[aria-invalid=true]]:ring-red";
