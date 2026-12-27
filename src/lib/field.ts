import { getContext, setContext } from 'svelte';

export interface FieldState {
	readonly label: string;
	readonly labelledby: string;
	readonly describedby: string | undefined;
	readonly invalid: true | undefined;
	readonly required: true | undefined;
}

const key = Symbol('ky-field');

export function setField(state: FieldState): void {
	setContext(key, state);
}

export function getField(): FieldState | undefined {
	return getContext<FieldState | undefined>(key);
}

export function fieldAria(
	field: FieldState | undefined,
	own: { 'aria-invalid'?: unknown; 'aria-describedby'?: string | null }
) {
	return {
		'aria-invalid': (own['aria-invalid'] ?? field?.invalid) as
			boolean | 'true' | 'false' | undefined,
		'aria-describedby': own['aria-describedby'] ?? field?.describedby
	};
}

export const invalidLook =
	'aria-[invalid=true]:border-red aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-inset aria-[invalid=true]:ring-red';

export const invalidWithin =
	'has-[[aria-invalid=true]]:border-red has-[[aria-invalid=true]]:ring-1 has-[[aria-invalid=true]]:ring-inset has-[[aria-invalid=true]]:ring-red';

/** The surface and states that `Input`, `Textarea` and `FileInput` share. */
export const textLook = [
	'rounded-control border border-line bg-field text-ink transition-[background-color,border-color] duration-fast',
	'enabled:hover:not-aria-[invalid=true]:border-line-strong',
	'disabled:cursor-not-allowed disabled:bg-disabled disabled:text-ink-faint'
];

/** The height and text of a field on one line. */
export const textSizes = {
	sm: 'h-[max(--spacing(7),var(--touch-size,0px))] text-[length:var(--touch-text,var(--text-xs))]',
	md: 'h-[max(--spacing(9),var(--touch-size,0px))] text-[length:var(--touch-text,var(--text-sm))]'
};

/**
 * The box of a checkbox or the circle of a radio. The row around it is the `group/choice` that
 * hover and press come from.
 */
export const choiceLook = [
	'group relative grid size-4.5 shrink-0 place-items-center border border-ink-muted bg-field',
	'transition-[background-color,border-color] duration-fast',
	'disabled:cursor-not-allowed disabled:border-line disabled:bg-disabled',
	'data-[state=checked]:not-disabled:border-accent data-[state=checked]:not-disabled:bg-accent',
	'data-[state=unchecked]:not-disabled:group-active/choice:bg-surface-active',
	'data-[state=checked]:not-disabled:group-hover/choice:bg-accent-hover',
	'data-[state=checked]:not-disabled:group-active/choice:bg-accent-active'
];

/** Left out of an invalid box, whose red border has to stay. */
export const choiceHoverBorder = [
	'data-[state=unchecked]:not-disabled:not-aria-[invalid=true]:group-hover/choice:border-ink',
	'data-[state=unchecked]:not-disabled:not-aria-[invalid=true]:group-active/choice:border-ink',
	'data-[state=checked]:not-disabled:not-aria-[invalid=true]:group-hover/choice:border-accent-hover',
	'data-[state=checked]:not-disabled:not-aria-[invalid=true]:group-active/choice:border-accent-active'
];

/**
 * A 44px area to press around a box with no text. The box's own square is raised above a
 * neighbour's area, so boxes that stand close still take their own presses.
 */
export const loneHitArea = [
	'touch:before:absolute touch:before:-inset-px touch:before:z-[1]',
	'touch:after:absolute touch:after:top-1/2 touch:after:left-1/2 touch:after:size-touch touch:after:-translate-1/2'
];
