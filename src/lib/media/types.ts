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

export interface Chapter {
	/** In seconds. */
	start: number;
	title?: string;
}

/** The pictures of a `SeekBar`: sheets of equal tiles, read row by row. */
export interface SeekImages {
	/** The URLs of the sheets, in order. */
	sheets: string[];
	/** How many tiles a sheet has across, and down. */
	columns: number;
	rows: number;
	/** One tile's size in pixels, which gives its shape. */
	width: number;
	height: number;
	/** The seconds between one tile and the next. */
	interval: number;
	/** How many pictures there are, where the last sheet isn't full. A later time shows the last. */
	count?: number;
}

export interface LyricLine {
	/** Empty for a break. */
	text: string;
	/** In seconds. Lines without one are plain text. */
	start?: number;
}
