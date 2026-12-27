/** The frame of a `Cover`: `portrait` is 2:3, `landscape` 16:9, `round` a circle. */
export type CoverShape = 'portrait' | 'square' | 'landscape' | 'round';

/** One step of a `JumpBar`, such as a letter. */
export interface JumpMark {
	/** A few characters, shown on the bar. */
	label: string;
	/** The accessible name and the tooltip, where `label` isn't clear. */
	title?: string;
	/** The index of the first item it stands for. */
	index: number;
	/** Nothing falls under it. */
	disabled?: boolean;
}
