import type { Component } from 'svelte';
import type { IconProps } from '../types.js';

/** The frame of a `Cover`: `portrait` is 2:3, `landscape` 16:9, `round` a circle. */
export type CoverShape = 'portrait' | 'square' | 'landscape' | 'round';

/** One tab of a `PlacePill`. */
export interface PillTab {
	label: string;
	/** Drawn filled while current. */
	icon: Component<IconProps>;
	/** Where it goes. Without it the tab is a button that calls `onclick`. */
	href?: string;
	onclick?: (event: MouseEvent) => void;
	/** The one that is open: marked `aria-current="page"`. */
	current?: boolean;
}

/** One place in the middle of a `TvBar`. */
export interface TvBarItem {
	label: string;
	href: string;
	/** The one that is open: marked `aria-current="page"`. */
	current?: boolean;
}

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
