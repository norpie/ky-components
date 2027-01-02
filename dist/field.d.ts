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
/** The surface and states that `Input`, `Textarea` and `FileInput` share. */
export declare const textLook: string[];
/** The height and text of a field on one line. */
export declare const textSizes: {
    sm: string;
    md: string;
};
/**
 * The box of a checkbox or the circle of a radio. The row around it is the `group/choice` that
 * hover and press come from.
 */
export declare const choiceLook: string[];
/** Left out of an invalid box, whose red border has to stay. */
export declare const choiceHoverBorder: string[];
/**
 * A 44px area to press around a box with no text. The box's own square is raised above a
 * neighbour's area, so boxes that stand close still take their own presses.
 */
export declare const loneHitArea: string[];
