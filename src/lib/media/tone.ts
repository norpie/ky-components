/**
 * A dark plate for a part that lies on a picture or a video. It redefines the roles that what is on
 * it reads, so that text, rows, buttons and focus rings are light in either scheme and theme.
 */
export const overlayPlate = [
	'bg-overlay-strong text-ink',
	'[--color-ink:var(--color-on-overlay)]',
	'[--color-ink-muted:color-mix(in_srgb,var(--color-on-overlay)_75%,transparent)]',
	'[--color-ink-faint:color-mix(in_srgb,var(--color-on-overlay)_45%,transparent)]',
	'[--color-accent-ink:var(--color-on-overlay)]',
	'[--color-focus:var(--color-on-overlay)]',
	'[--color-line:color-mix(in_srgb,var(--color-on-overlay)_20%,transparent)]',
	'[--color-line-strong:color-mix(in_srgb,var(--color-on-overlay)_35%,transparent)]',
	'[--color-surface-hover:color-mix(in_srgb,var(--color-on-overlay)_14%,transparent)]',
	'[--color-surface-active:color-mix(in_srgb,var(--color-on-overlay)_24%,transparent)]',
	'[--color-row-selected:color-mix(in_srgb,var(--color-on-overlay)_18%,transparent)]'
].join(' ');

export type Tone = 'default' | 'overlay';
