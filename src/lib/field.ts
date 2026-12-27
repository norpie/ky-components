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
