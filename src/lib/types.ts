import type { Component } from 'svelte';

type IconWeight = 'bold' | 'duotone' | 'fill' | 'light' | 'thin' | 'regular';

/** The shape phosphor-svelte icons present, narrowed to what this library sets. */
export type IconProps = { size?: number | string; weight?: IconWeight };

export interface TabItem {
	value: string;
	label: string;
	/** Small count shown after the label, as on "Open orders 2". */
	badge?: string | number;
}

export interface SegmentedItem {
	value: string;
	/** Visible for text items; the accessible name for icon items. */
	label: string;
	icon?: Component<IconProps>;
	/**
	 * Colour of the label once this segment is pressed. Defaults to `accent` for an icon
	 * item and `neutral` for a text one. `buy` and `sell` exist because the order side is a
	 * pick-one-of-two like any other and had been hand-rolled to get the two colours.
	 */
	tone?: 'neutral' | 'accent' | 'buy' | 'sell';
}

/** One label/value pair inside a `RecordList` card. */
export interface RecordEntry {
	label: string;
	value: string;
	/** For a value that carries its own colour, such as a side. */
	class?: string;
}

/**
 * A row rendered as a card rather than as a table row. Below the layout's breakpoint a
 * six-column table is a horizontal scroller, so the same data is stacked instead.
 */
export interface RecordItem {
	id: string;
	title: string;
	/** Rendered opposite the title: the figure the row is about. */
	value?: string;
	entries: RecordEntry[];
}
