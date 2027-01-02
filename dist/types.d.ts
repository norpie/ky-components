import type { Component, Snippet } from 'svelte';
type IconWeight = 'bold' | 'duotone' | 'fill' | 'light' | 'thin' | 'regular';
/** The shape phosphor-svelte icons present, narrowed to what this library sets. */
export type IconProps = {
    size?: number | string;
    weight?: IconWeight;
};
export interface TabItem {
    value: string;
    label: string;
    /** Drawn before the label. */
    icon?: Component<IconProps>;
    /** Small count shown after the label, as on "Open orders 2". */
    badge?: string | number;
}
/** One tab of `LinkTabs`: a page of its own. */
export interface LinkTabItem {
    href: string;
    label: string;
    /** Drawn before the label. */
    icon?: Component<IconProps>;
    /** Small count shown after the label, as on "Open orders 2". */
    badge?: string | number;
}
export interface SegmentedItem {
    value: string;
    /** Visible for text items; the accessible name for icon items. */
    label: string;
    icon?: Component<IconProps>;
    /**
     * Colour of the label or icon once this segment is pressed, `neutral` by default. `buy` and
     * `sell` colour the two sides of an order-side control.
     */
    tone?: 'neutral' | 'accent' | 'buy' | 'sell';
}
/**
 * One row of a `Combobox`: what it is, and the figure beside it.
 *
 * `Select` takes the same three fields inline. It is spelled out here because a combobox
 * row can be drawn by the caller's own snippet, and the snippet has to name the type it
 * is handed.
 */
export interface ChoiceItem {
    value: string;
    label: string;
    /** A figure at the right of the row: a count, a price. */
    note?: string;
    disabled?: boolean;
}
/** One label/value pair inside a `RecordList` card. */
export interface RecordEntry {
    label: string;
    /**
     * A snippet where the table cell this replaces held a component rather than a string,
     * such as a `Meter`. It takes the record, so one snippet serves every card and reads
     * the figures off the row it is drawing. Rendered in place of the value text, without
     * the truncation, since a component sizes itself.
     */
    value: string | Snippet<[RecordItem]>;
    /** A figure rather than a word: set in the monospaced face, like a numeric `Td`. */
    numeric?: boolean;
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
    /**
     * Where the whole card navigates. A table row can carry a click handler beside the
     * anchor in its name cell, but a card is one tap target, so the link is the card.
     */
    href?: string;
    /** Rendered opposite the title: the figure the row is about. */
    value?: string;
    entries: RecordEntry[];
}
/** One pair of a `DescriptionList`. */
export interface DescriptionItem {
    /** For a snippet that draws several values: which one this is. Labels may repeat. */
    id?: string;
    label: string;
    /**
     * Text, or a snippet for a link or a badge. Text keeps its line breaks. An empty string,
     * `null` and `undefined` are drawn as a dash; a snippet that draws nothing is not.
     */
    value?: string | Snippet<[DescriptionItem]> | null;
    /** A figure rather than a word: set in the monospaced face. */
    numeric?: boolean;
    /** For a value that carries its own colour. */
    class?: string;
    /** On the label, such as `font-mono` for a key as a program writes it. */
    labelClass?: string;
}
/**
 * One column of a `Table` that sizes its own columns.
 *
 * Widths are pixels because a drag is pixels. A percentage cannot be added to a
 * pointer delta without reading the container first, and the layout that made
 * percentages necessary (`table-layout: auto`, where a stated width is a hint the
 * browser may discard) is what a column model replaces.
 */
export interface TableColumn {
    /** Stable identity: what a sort reports, and what a stored width is filed under. */
    key: string;
    label: string;
    align?: 'left' | 'right';
    /**
     * Width in pixels. Leave it off exactly one column: that column takes whatever is
     * left, so the table fills its container and the row rules reach its right edge.
     */
    width?: number;
    /** Floor for a drag. On the column with no width, the width it will not go below. */
    minWidth?: number;
    /** Whether the header is a button that reports a sort. */
    sortable?: boolean;
    /** Long form for the header cell's `title`. */
    title?: string;
}
export interface SidebarLink {
    /** Already resolved by the caller; the sidebar renders it as given. */
    href: string;
    label: string;
    /**
     * Without one, the icon rail shows the label's first letter. The expanded sidebar keeps
     * room for the icon only while some link has one; with none, the labels start at the edge.
     */
    icon?: Component<IconProps>;
    /** The current page: drawn in the selection colours and marked `aria-current="page"`. */
    active?: boolean;
    /**
     * The colour the link takes while active. `accent` is the selection accent; the others mark
     * a page that is set apart, such as a sandbox or a danger zone.
     */
    tone?: SidebarTone;
    /**
     * A number, or a few words such as "2 firing", which go under the label where they don't fit beside
     * it. A dot in the icon rail. Zero, an empty string and undefined draw nothing.
     */
    count?: number | string;
    /**
     * `attention` for a count that asks for action, such as items waiting for review, and `critical`
     * for one that reports a failure.
     */
    countTone?: SidebarCountTone;
}
export type SidebarTone = 'accent' | 'amber' | 'green' | 'red';
export type SidebarCountTone = 'neutral' | 'attention' | 'critical';
export interface SidebarGroup {
    /** Heading above the links. In the icon rail it becomes a rule between groups. */
    label?: string;
    links: SidebarLink[];
}
/** One page in a `SettingsNav` or a `SettingsLayout`. A `SidebarLink` fits it. */
export interface SettingsLink {
    /** Already resolved by the caller, as a `SidebarLink`'s is. */
    href: string;
    label: string;
    icon?: Component<IconProps>;
    /** The current page: marked `aria-current="page"`. */
    active?: boolean;
    /** A number, or a few words such as "1 warning". Zero draws nothing. */
    count?: number | string;
    /** `attention` for a count that asks for action, `critical` for one that reports a failure. */
    countTone?: SidebarCountTone;
}
export interface SettingsGroup {
    /** Heading above the links. */
    label?: string;
    links: SettingsLink[];
}
/** One choice in a `SidebarSwitcher`, such as a workspace or an account. */
export interface SwitcherEntry {
    id: string;
    label: string;
    /** Second line under the label, such as a plan or a role. */
    detail?: string;
    icon: Component<IconProps>;
    /** Shown at the right of the menu row. Display only: the host binds the keys. */
    shortcut?: string;
}
/** One step of a `Breadcrumb`. */
export interface Crumb {
    label: string;
    /** Already resolved by the caller, as a `SidebarLink`'s is. Without it the crumb is plain text. */
    href?: string;
}
/** One figure in a `StatRow`. */
export interface Stat {
    label: string;
    /** The figure as shown, usually rounded or abbreviated. */
    value: string;
    /** The full figure, shown on hover over the value. */
    exact?: string | null;
    /** One muted line under the value, wrapping to two at most. */
    note?: string;
    /** Shown in amber in place of `note`. */
    warn?: string;
    /** Further explanation, in a tooltip on an info mark beside the label. */
    detail?: string;
    /** A class for the value's colour, such as `text-green` for a rise. Defaults to `text-ink`. */
    tone?: string;
}
/** Where a page's data stands, as `LoadState` draws it. */
export type LoadPhase = 'loading' | 'ready' | 'failed' | 'missing' | 'forbidden' | 'signed-out' | 'limited';
export interface PaletteItem {
    id: string;
    label: string;
    /** Muted text at the end of the row. */
    detail?: string;
    /** Makes the row a link. */
    href?: string;
    icon?: Component<IconProps>;
    disabled?: boolean;
}
export interface PaletteGroup<I extends PaletteItem = PaletteItem> {
    /** The group's heading, unique among the groups. */
    label: string;
    items: readonly I[];
    /** A line under the items, such as "Searching…" or what went wrong. */
    note?: string;
}
export {};
