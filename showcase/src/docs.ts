export const groups = [
	'Actions',
	'Structure',
	'Navigation',
	'Mobile',
	'Forms',
	'Data',
	'Charts',
	'Media',
	'Chat',
	'Feedback',
	'K/Y',
	'Helpers'
] as const;

export type Group = (typeof groups)[number];

export interface ExampleRef {
	/** File name under `examples/<slug>/`, without the extension. */
	file: string;
	title: string;
	note?: string;
	/** Shown with its overlays open, inside the preview. */
	open?: boolean;
	/** For an `open` example: how much room the open overlay needs. Defaults to `md`. */
	openHeight?: 'sm' | 'md' | 'lg';
	/** Content that is wide by nature: kept top-left and full width instead of centred. */
	fill?: boolean;
	/** A whole screen, which also opens on its own at `/examples/<slug>/<file>`. */
	page?: boolean;
}

export interface Doc {
	slug: string;
	name: string;
	group: Group;
	summary: string;
	/** Component names in `virtual:ky-props` whose props are tabulated. */
	components: string[];
	/** Exported names in `virtual:ky-types` shown with their doc and source. */
	api?: string[];
	/** Source files of `virtual:ky-types` whose every export is shown. */
	apiFiles?: string[];
	examples: ExampleRef[];
}

export const docs: Doc[] = [
	{
		slug: 'button',
		name: 'Button',
		group: 'Actions',
		summary:
			'The standard action, in primary, secondary, ghost, buy, sell, warning, danger and overlay variants. With `href` it is a link with the same look, and `buttonClass` gives the look to an element of your own. It has no width or margin of its own; set them with `class`.',
		components: ['Button'],
		examples: [
			{
				file: 'Variants',
				title: 'Variants',
				note: 'Buy and sell are the order-side fills. Danger is for deleting and overwriting.'
			},
			{
				file: 'States',
				title: 'States',
				fill: true,
				note: 'Hover, Pressed and Focus are held still by `data-show`, an attribute of this site and not of the library. A phone or a touch screen makes every button at least 44 px high.'
			},
			{
				file: 'Danger',
				title: 'Deleting beside selling',
				fill: true,
				note: '`danger` is outlined in the page. The solid `danger-solid` is for the button that confirms the delete.'
			},
			{
				file: 'Overlay',
				title: 'On a picture or a video',
				fill: true,
				note: "`overlay` keeps its own dark fill and light focus ring in both schemes. The states are held still by `data-show`, which is the site's own."
			},
			{
				file: 'Disabled',
				title: 'Disabled',
				note: 'A disabled button has a grey fill or none, with faint text, and no hover or press. A busy one keeps its look, even in a disabled fieldset.'
			},
			{
				file: 'Busy',
				title: 'Busy',
				note: 'A busy button keeps its width, colour and focus, with a spinner in place of the label, and clicks do nothing until it is done. The last three are shown busy all the time.'
			},
			{
				file: 'BusyForm',
				title: 'Busy in a form',
				note: 'Enter in the field does not submit again while the button is busy.'
			},
			{
				file: 'Links',
				title: 'As links',
				note: 'The last is disabled: it has no `href`, so it cannot be followed or focused.'
			},
			{
				file: 'Sizes',
				title: 'Sizes',
				note: '`md` is the default. `sm` is for dense rows and toolbars. On a phone or a touch screen both are at least 44 px high.'
			},
			{ file: 'WithIcon', title: 'With an icon' },
			{
				file: 'LongLabel',
				title: 'Long labels',
				note: 'A label wraps between words and the button grows with it. `class="wrap-anywhere"` also breaks a word that is too long for a line.'
			},
			{ file: 'InRow', title: 'Beside an Input and a Select', note: 'All three are one height.' },
			{
				file: 'ClassOverride',
				title: 'Class override',
				note: 'A utility passed as `class` wins over the base through `cn()`.'
			}
		]
	},
	{
		slug: 'icon-button',
		name: 'IconButton',
		group: 'Actions',
		summary:
			'A square or round icon button for rails, toolbars and, as `overlay`, pictures and videos. Its label is its tooltip and its accessible name, so it needs a `TooltipProvider` above it.',
		components: ['IconButton'],
		api: ['IconProps'],
		examples: [
			{ file: 'Basic', title: 'Active and disabled', note: 'Press one to make it the active one.' },
			{
				file: 'States',
				title: 'States',
				fill: true,
				note: 'Hover, Pressed and Focus are held still by `data-show`, an attribute of this site and not of the library. A busy button keeps its focus. A phone or a touch screen makes every one at least 44 px square.'
			},
			{
				file: 'RoundOverlay',
				title: 'Round and overlay',
				fill: true,
				note: '`round` for a circle and `variant="overlay"` on a picture or a video. The first four on the picture are Rest, Hover, Pressed and Focus, held still by `data-show`, which is the site\'s own.'
			},
			{ file: 'ShowLabel', title: 'With the label shown', note: 'Set the width with `class`.' },
			{
				file: 'Expanded',
				title: 'Controlling something open',
				note: '`aria-expanded` is passed through.'
			},
			{
				file: 'Links',
				title: 'As links',
				note: 'The second is the current page. The last is disabled: it has no `href`.'
			},
			{
				file: 'Counts',
				title: 'With a count',
				note: 'The badge stops at 99+; the accessible name and the tooltip have the full number. Zero shows none.'
			},
			{
				file: 'Sizes',
				title: 'Sizes',
				note: '`lg` is the default. `sm` and `md` are as tall as a `Button` of that size.'
			},
			{
				file: 'TooltipSide',
				title: 'Where the tooltip opens',
				note: "`tooltipSide` picks the side. Without it the tooltip opens to the right, and below in `AppShell`'s top bar, where it would otherwise cover the button beside it."
			}
		]
	},
	{
		slug: 'text-action',
		name: 'TextAction',
		group: 'Actions',
		summary: 'A text-only action for the edge of a panel or a row of secondary actions.',
		components: ['TextAction'],
		examples: [
			{ file: 'Tones', title: 'Tones' },
			{
				file: 'States',
				title: 'States',
				fill: true,
				note: 'Hover, Pressed and Focus are held still by `data-show`, an attribute of this site and not of the library.'
			},
			{
				file: 'Disabled',
				title: 'Disabled',
				note: 'A disabled action is drawn in faint ink and does not react to hover.'
			},
			{
				file: 'Row',
				title: 'In a row',
				note: '`danger` is plain ink that turns red under the pointer. Use it for a destructive or cancelling action.'
			}
		]
	},
	{
		slug: 'link',
		name: 'Link',
		group: 'Actions',
		summary:
			'An anchor in the link colour that underlines on hover, for navigation inside or between pages. It takes any anchor attribute. For an action that is not navigation, use a `TextAction`.',
		components: ['Link'],
		examples: [
			{ file: 'Inline', title: 'Inside a sentence' },
			{ file: 'External', title: 'External, in a new tab' },
			{ file: 'Tones', title: 'Tones', note: 'All three underline under the pointer.' }
		]
	},
	{
		slug: 'chip',
		name: 'Chip',
		group: 'Actions',
		summary:
			'A small button for a filter or a quick choice. With `pressed` it is a toggle that says whether it is on.',
		components: ['Chip'],
		examples: [
			{
				file: 'Table',
				title: 'States',
				fill: true,
				note: 'The second row is pressed. Hover, Pressed and Focus are held still by `data-show`, an attribute of this site and not of the library. A phone or a touch screen presses a chip over at least 44 px.'
			},
			{
				file: 'Filters',
				title: 'A row of filters',
				note: 'The row wraps. `Clear all` does something once, so it has no `pressed`.'
			}
		]
	},
	{
		slug: 'app-shell',
		name: 'AppShell',
		group: 'Structure',
		summary:
			"The frame of an application: the sidebar over the whole height, and beside it a top bar with a breadcrumb and an account area, an optional banner and a main area that scrolls on its own. One line runs under the top bar and the corner, the cell above the sidebar that holds the wordmark or a switcher; another runs down the sidebar. A skip link comes first. Back closes the drawer, unless `history` is false. The window doesn't scroll, so SvelteKit doesn't reset or restore the scroll position; the README has the code for the root layout, which uses `restoreScroll`.",
		components: ['AppShell'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'Sidebar, breadcrumb and account',
				note: 'Below md the sidebar becomes a drawer, opened from the top bar.'
			},
			{ file: 'Banner', fill: true, title: 'With a banner' },
			{
				file: 'Brand',
				fill: true,
				page: true,
				title: 'The mark and name in the corner',
				note: 'For an application with nothing to switch between. The rail keeps the mark.'
			},
			{
				file: 'Workspaces',
				fill: true,
				page: true,
				title: 'A switcher in the corner',
				note: "The mark stays and the current workspace takes the wordmark's place."
			}
		]
	},
	{
		slug: 'settings-layout',
		name: 'SettingsLayout',
		group: 'Structure',
		summary:
			"A settings screen: the pages' rail beside a column of sections. In a narrow place it is one column, with the list of pages at one address and each page under a bar with a way back. It takes `Page`'s place.",
		components: ['SettingsLayout'],
		api: ['SettingsLink', 'SettingsGroup'],
		examples: [
			{ file: 'General', fill: true, page: true, title: 'A page of settings' },
			{
				file: 'List',
				fill: true,
				page: true,
				title: 'The list of pages',
				note: 'On a wide screen the rail stands beside a page as usual.'
			}
		]
	},
	{
		slug: 'page',
		name: 'Page',
		group: 'Structure',
		summary:
			"The column a page's parts stand in: its width, the padding around it and the space between the parts. It is a container, so queries in it measure the column, and it keeps clear of a phone's notch and gesture bar. It works inside `AppShell` and without it.",
		components: ['Page'],
		examples: [
			{
				file: 'Widths',
				fill: true,
				page: true,
				title: 'Widths',
				note: 'The line shows the column. `narrow` is for a form or a text, `wide` for a table that wants the whole window. The full page has room to tell them apart.'
			},
			{
				file: 'InAppShell',
				fill: true,
				page: true,
				title: 'Inside AppShell',
				note: '`AppShell` has the `main` element, so the page stays a `div`.'
			}
		]
	},
	{
		slug: 'page-header',
		name: 'PageHeader',
		group: 'Structure',
		summary:
			'The top of a page: its title, a one-sentence summary, the actions at the right and, where a line is not enough, an explanation in a disclosure.',
		components: ['PageHeader'],
		examples: [
			{ file: 'Basic', fill: true, title: 'Title and summary' },
			{
				file: 'Full',
				fill: true,
				title: 'With leading, actions and about',
				note: "`leading` is for the entity's own icon. The actions wrap under the title when the row is too narrow."
			}
		]
	},
	{
		slug: 'panel',
		name: 'Panel',
		group: 'Structure',
		summary:
			'A bordered box for one object or part of a page, with an optional heading, and a foot for its status and buttons. It has no fill of its own. It takes the attributes of a `section`, `role` and `data-` attributes included.',
		components: ['Panel'],
		api: ['IconProps'],
		examples: [
			{ file: 'Basic', fill: true, title: 'Eyebrow, title and action' },
			{
				file: 'Status',
				fill: true,
				title: 'With a logo, a status and buttons',
				note: 'For a separate object with its own state. The status is announced when it changes. On a phone it takes a line of its own and the buttons share the width.'
			},
			{ file: 'WithIcon', fill: true, title: 'With an icon' },
			{
				file: 'Links',
				fill: true,
				title: 'A panel that is a link',
				note: "With `href` a press anywhere goes where the title's link does. The button in the first panel works by itself, and the last panel has a `target` that opens a new tab."
			},
			{
				file: 'Nested',
				fill: true,
				title: 'Panels inside a panel',
				note: 'The inner titles are `h3`, one level under the outer `h2`, and `size="sm"`.'
			},
			{
				file: 'NoPadding',
				fill: true,
				title: 'Without padding',
				note: '`flush` removes the panel padding so a list can meet the edges. The header keeps its inset.'
			}
		]
	},
	{
		slug: 'section',
		name: 'Section',
		group: 'Structure',
		summary:
			'A section of a page with a heading row that takes actions. It draws no card; `Panel` does.',
		components: ['Section'],
		examples: [
			{ file: 'Basic', fill: true, title: 'A heading and its content' },
			{ file: 'Description', fill: true, title: 'With a description' },
			{ file: 'Actions', fill: true, title: 'With actions', note: 'A caption or a button.' },
			{
				file: 'Sizes',
				fill: true,
				title: 'Sizes',
				note: '`lg` is the default and `sm` is for dense dashboards. `as` sets the heading level; neither follows the other.'
			}
		]
	},
	{
		slug: 'eyebrow',
		name: 'Eyebrow',
		group: 'Structure',
		summary: 'A small uppercase kicker above a title or a figure.',
		components: ['Eyebrow'],
		examples: [{ file: 'Basic', title: 'Above a line of text' }]
	},
	{
		slug: 'disclosure',
		name: 'Disclosure',
		group: 'Structure',
		summary:
			'A summary that opens the content under it. It is a native `<details>`, so it works before the page hydrates and find-in-page opens it.',
		components: ['Disclosure'],
		examples: [
			{ file: 'Basic', fill: true, title: 'Closed until asked' },
			{
				file: 'Bound',
				fill: true,
				title: 'Bound',
				note: '`bind:open` reads and sets whether it is open.'
			},
			{
				file: 'Large',
				fill: true,
				title: 'A larger summary',
				note: 'The summary can be a snippet, and `summaryClass` changes its type.'
			},
			{ file: 'Nested', fill: true, title: 'One inside another' }
		]
	},
	{
		slug: 'modal',
		name: 'Modal',
		group: 'Structure',
		summary:
			'A dialog over a scrim, built on bits-ui. Focus is trapped while it is open and returns to the opener when it closes. On a phone or a touch screen it is a sheet at the bottom edge, unless `sheet` is false. A press outside closes it, and so does pulling the sheet down; `dismissible={false}` turns both off where what was typed would be lost. The content scrolls under the title and above the `footer`. It puts space between its title or description and the content; a larger top margin on the first element replaces that space. An `id` and `data-` attributes go on the dialog itself.',
		components: ['Modal'],
		examples: [
			{ file: 'Open', title: 'Open', note: 'Shown open, as it looks once triggered.', open: true },
			{ file: 'Basic', title: 'Opened by a button' },
			{
				file: 'Form',
				title: 'A form with a footer',
				note: "The footer stays in view and its submit button names the form. On a phone the dialog is a sheet. With `dismissible={false}` a press outside or a pull doesn't lose what was typed."
			},
			{
				file: 'Wide',
				title: 'Wider than a form',
				note: '`size="lg"` has room for two columns, `xl` for a wide table. Every size stays inside the window.'
			}
		]
	},
	{
		slug: 'sheet',
		name: 'Sheet',
		group: 'Structure',
		summary:
			'A panel joined to the bottom edge, for a menu, a list or a short form on a phone. It closes by dragging it down, by a press outside, by Escape and by Back, and is at most 85% of the window high.',
		components: ['Sheet'],
		examples: [
			{
				file: 'Open',
				title: 'Open',
				note: 'Shown open, as it looks once triggered.',
				open: true,
				openHeight: 'lg'
			},
			{
				file: 'Actions',
				title: "A thing's actions",
				note: 'The title names the thing. Rows are `min-h-touch-row` high.'
			},
			{ file: 'Form', title: 'A form with a footer', note: 'The footer stays in view.' },
			{
				file: 'Long',
				title: 'Long content',
				note: 'A drag in scrolled content scrolls; from the top it closes the sheet, once the content has been still for half a second. Put `data-no-drag` on something in it that is dragged itself, such as a list to sort.'
			},
			{ file: 'Stacked', title: 'A sheet from a sheet' },
			{ file: 'Untitled', title: 'Without a title', note: '`label` names it.' }
		]
	},
	{
		slug: 'confirm-dialog',
		name: 'ConfirmDialog',
		group: 'Structure',
		summary:
			'Asks before an action, on the bits-ui alert dialog. It runs the action itself: while that is under way neither Escape nor Cancel closes it, on success it closes, and on failure it stays open with the error. A click outside never closes it. An `id` and `data-` attributes go on the dialog itself.',
		components: ['ConfirmDialog'],
		examples: [
			{ file: 'Open', title: 'Open', note: 'Shown open, as it looks once triggered.', open: true },
			{
				file: 'Slow',
				title: 'A slow action',
				note: 'Focus starts on Cancel, because the variant is `danger`.'
			},
			{
				file: 'Failing',
				title: 'An action that fails',
				note: 'The first try fails and the second succeeds.'
			},
			{ file: 'Primary', title: 'Primary', note: 'Focus starts on the confirm button.' },
			{
				file: 'RichDescription',
				title: 'A list and a link in the description',
				note: '`description` can be a snippet. All of it is read out when the dialog opens, so keep it short.'
			}
		]
	},
	{
		slug: 'confirm',
		name: 'confirm',
		group: 'Structure',
		summary:
			'Asks before an action from code: `if (await confirm({ title, confirmLabel }))`. A `ConfirmHost`, mounted once near the root of the app, draws the question as a `ConfirmDialog`, and the focus starts on Cancel. It goes back to the button that asked, unless that is `disabled` by then: use `busy` there. An app that handles Back itself sets `history={false}` and gets a function that answers no from `onopen`. A `signal` takes the question away when what it asks about is gone.',
		components: ['ConfirmHost'],
		api: ['confirm', 'ConfirmOptions'],
		examples: [
			{
				file: 'Basic',
				title: 'From a button',
				note: 'The confirm button names what it does. Questions asked together are shown one at a time.'
			},
			{
				file: 'FromMenu',
				title: 'From a menu item',
				note: "The focus returns to the menu's trigger."
			},
			{
				file: 'Withdrawn',
				title: 'A question that can be withdrawn',
				note: 'When the `signal` aborts, the question closes and the answer is false.'
			}
		]
	},
	{
		slug: 'dialog-actions',
		name: 'DialogActions',
		group: 'Structure',
		summary:
			'The row of buttons at the foot of a dialog, at the right and wrapping when it is too narrow. On a phone or a touch screen the buttons share the width. It goes wherever the buttons have to be, often inside the form of the body. As the first thing in a `Modal` it needs no space of its own; below other content, set it with `class`.',
		components: ['DialogActions'],
		examples: [
			{ file: 'Open', title: 'Open', note: 'Shown open, as it looks once triggered.', open: true },
			{
				file: 'InForm',
				title: 'Inside a form',
				note: 'The row is inside the `<form>`, so the primary button submits it and Enter does too.'
			}
		]
	},
	{
		slug: 'popover',
		name: 'Popover',
		group: 'Structure',
		summary:
			'A floating panel opened from a button, or at an element of the host, for details and small forms. It has no width or padding of its own. For a list of actions or choices, use `Menu`. On a phone or a touch screen it is a sheet titled with `label`, unless `sheet` is false.',
		components: ['Popover'],
		examples: [
			{
				file: 'Open',
				title: 'Open',
				note: 'Shown open, as it looks once triggered.',
				open: true,
				openHeight: 'lg'
			},
			{ file: 'Basic', title: 'From a button', note: 'Spread the props on the trigger.' },
			{
				file: 'Anchored',
				title: 'At an element',
				note: 'One popover for several rows, opened at the pressed one.'
			},
			{
				file: 'InModal',
				title: 'With a Modal',
				note: 'A popover inside a `Modal`, and a `Modal` opened from a popover, which passes `keepOpen`.'
			}
		]
	},
	{
		slug: 'tooltip-provider',
		name: 'TooltipProvider',
		group: 'Structure',
		summary:
			'Mounts the tooltip context that `IconButton` reads. Mount it once, near the root of the app. It is exported from this package so the provider and `IconButton` use the same copy of bits-ui.',
		components: ['TooltipProvider'],
		examples: [
			{
				file: 'Open',
				title: 'Tooltip shown',
				note: 'Shown open, as it looks once triggered.',
				open: true,
				openHeight: 'sm'
			},
			{ file: 'Basic', title: 'Around an IconButton' }
		]
	},
	{
		slug: 'tabs',
		name: 'Tabs',
		group: 'Navigation',
		summary:
			'A tab strip with one `TabPanel` per item. Roles and arrow-key movement come from bits-ui. Where each tab is a page with its own address, use `LinkTabs`.',
		components: ['Tabs', 'TabPanel'],
		api: ['TabItem'],
		examples: [
			{
				file: 'Inline',
				fill: true,
				title: 'Inline',
				note: 'Tabs pack from the left. A badge follows the label.'
			},
			{ file: 'Split', fill: true, title: 'Split', note: 'The strip is divided evenly.' },
			{
				file: 'Icons',
				fill: true,
				title: 'With icons',
				note: '`iconOnly="narrow"` drops the labels while they don’t fit, and a tooltip then shows each one. Make the box narrower.'
			},
			{
				file: 'Scrolling',
				fill: true,
				title: 'More than fit',
				note: 'The strip scrolls, and a tab chosen from outside is brought into view.'
			}
		]
	},
	{
		slug: 'link-tabs',
		name: 'LinkTabs',
		group: 'Navigation',
		summary:
			'A row of tabs that are links, each a page of its own. The app draws it above those pages, in their layout, and says which is open with `current`. It looks like `Tabs`, but the links are all in the Tab order and there are no arrow keys. For parts of one page, use `Tabs`.',
		components: ['LinkTabs'],
		api: ['LinkTabItem'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'The pages of one record',
				note: 'The examples set `current` themselves and stay on this page. In an app it follows the address.'
			},
			{ file: 'Badges', fill: true, title: 'With counts' },
			{
				file: 'Icons',
				fill: true,
				title: 'With icons',
				note: '`iconOnly="narrow"` drops the labels while they don’t fit, and a tooltip then shows each one. Make the box narrower.'
			},
			{
				file: 'Scrolling',
				fill: true,
				title: 'More than fit',
				note: 'The strip scrolls, and the current tab is brought into view.'
			}
		]
	},
	{
		slug: 'segmented-control',
		name: 'SegmentedControl',
		group: 'Navigation',
		summary:
			'A pick-one-of-few control, as text, as icons, or as the full-width order-side switch.',
		components: ['SegmentedControl'],
		api: ['SegmentedItem', 'IconProps'],
		examples: [
			{ file: 'Compact', title: 'Compact' },
			{ file: 'Icons', title: 'Icons' },
			{ file: 'Prominent', title: 'Prominent', note: '`tone` colours the pressed label.' }
		]
	},
	{
		slug: 'menu',
		name: 'Menu',
		group: 'Navigation',
		summary:
			'A dropdown menu: items, links, disabled items, separators and a radio group. On a phone and a touch screen it is a sheet at the bottom of the window.',
		components: ['Menu', 'MenuItem', 'MenuRadioGroup', 'MenuRadioItem', 'MenuSeparator'],
		examples: [
			{
				file: 'Open',
				title: 'Open',
				note: 'Shown open, as it looks once triggered.',
				open: true,
				openHeight: 'lg'
			},
			{ file: 'Basic', title: 'Items, a link, a radio group' },
			{
				file: 'Actions',
				title: "A thing's actions",
				note: 'An icon-only ghost trigger. In the sheet, the title names the thing.'
			},
			{ file: 'Current', title: 'The current one of several' },
			{ file: 'Disabled', title: 'Disabled' },
			{ file: 'InDialogs', title: 'Inside a modal and a sheet' }
		]
	},
	{
		slug: 'theme-menu-group',
		name: 'ThemeMenuGroup',
		group: 'Navigation',
		summary:
			'The system, dark and light choice as a radio group inside a `Menu`, bound to `theme`, so the choice is stored and applied at once.',
		components: ['ThemeMenuGroup'],
		api: ['theme', 'Theme', 'IconProps'],
		examples: [
			{
				file: 'Open',
				title: 'Open',
				note: 'Shown open, as it looks once triggered.',
				open: true,
				openHeight: 'lg'
			},
			{ file: 'Basic', title: 'With other items' },
			{ file: 'Icons', title: 'With icons' }
		]
	},
	{
		slug: 'account-menu',
		name: 'AccountMenu',
		group: 'Navigation',
		summary:
			"The menu for the signed-in account: its name or a placeholder in the trigger, the theme choice and the host's items. Signing in and out stay the host's.",
		components: ['AccountMenu'],
		api: ['theme', 'Theme', 'IconProps'],
		examples: [
			{
				file: 'Open',
				title: 'Open',
				note: 'Shown open, as it looks once triggered.',
				open: true,
				openHeight: 'lg'
			},
			{
				file: 'States',
				title: 'Signed in, loading and signed out',
				note: 'With an `icon`, the name moves into the menu on a narrow screen.'
			},
			{
				file: 'CustomTrigger',
				title: 'Own trigger',
				note: '`trigger` replaces what the button shows, and `class` its shape.'
			},
			{
				file: 'Icon',
				title: 'The icon alone',
				note: 'For the top bar of `AppShell`. The name heads the menu.'
			}
		]
	},
	{
		slug: 'service-switcher',
		name: 'ServiceSwitcher',
		group: 'K/Y',
		summary:
			"A console's name at the left of its navbar, as a menu of its sibling applications on neighbouring subdomains. Import it from `ky-components/ky`, which also has `services`, the list of K/Y's applications.",
		components: ['ServiceSwitcher'],
		api: ['Service', 'serviceUrl', 'services'],
		examples: [
			{
				file: 'Basic',
				title: 'Current service',
				note: 'On an IP address or a one-label host such as 127.0.0.1 there are no sibling services, so the links are disabled.'
			},
			{
				file: 'Custom',
				title: 'Without a brand',
				note: 'With an empty `brand` each entry is the service name alone.'
			}
		]
	},
	{
		slug: 'logo',
		name: 'Logo',
		group: 'K/Y',
		summary:
			"K/Y's mark as inline SVG in the text's colour, so it follows the theme and the scheme. It has no width or margin of its own; set its height with `class`. Import it from `ky-components/ky`.",
		components: ['Logo'],
		examples: [
			{
				file: 'Variants',
				title: 'Variants',
				note: '`mark` is the default. `icon` is drawn on whole pixels of a 16 px grid, for that size.'
			},
			{
				file: 'Sizes',
				fill: true,
				title: 'Sizes',
				note: 'Give `icon` its 16 px exactly: `h-4` is 17.6 px in the K/Y theme, which blurs it.'
			},
			{ file: 'Colour', title: 'Colour', note: 'It takes the colour of the text around it.' },
			{
				file: 'InBar',
				fill: true,
				title: "Beside a service's name",
				note: 'The name says it already, so an empty `label` hides the mark from screen readers.'
			}
		]
	},
	{
		slug: 'ky-spinner',
		name: 'KySpinner',
		group: 'K/Y',
		summary:
			"K/Y's mark as a loading indicator: it opens and turns while `loading`, and closes into the mark again after. It takes the text's colour. Import it from `ky-components/ky`; for anything that isn't K/Y's, use `Spinner`.",
		components: ['KySpinner'],
		examples: [
			{
				file: 'Sizes',
				fill: true,
				title: 'Sizes',
				note: "At rest it is `Logo`'s mark at the same size, so one can take the other's place. While it turns, the arms reach about a third of its size past its box on every side: leave room, and don't clip it."
			},
			{
				file: 'InBar',
				fill: true,
				title: "Beside a service's name",
				note: '`onsettled` is called once it has closed into the mark, which is after `loading` has ended.'
			}
		]
	},
	{
		slug: 'favicon',
		name: 'Favicon and app icons',
		group: 'K/Y',
		summary:
			"The mark in light ink on a dark tile, which reads on light and dark tab bars. Import the SVG from `ky-components/ky/favicon.svg`. The package's `dist/ky/brand/` also has `apple-touch-icon.png` for an iOS home screen, `icon-192.png` and `icon-512.png` for a web app manifest, and `icon-maskable-512.png` for the manifest's maskable icon; copy those into the app's static folder.",
		components: [],
		examples: [{ file: 'Tab', fill: true, title: 'On a light and a dark tab bar' }]
	},
	{
		slug: 'sidebar',
		name: 'Sidebar',
		group: 'Navigation',
		summary:
			'An app sidebar of grouped links that collapses to an icon rail and, below the md breakpoint, opens as a drawer. A wordmark or a switcher goes in its corner, a search field in its header and a collapse toggle in its footer. Back closes the drawer, unless `history` is false.',
		components: ['Sidebar', 'SidebarBrand', 'SidebarMenu', 'SidebarSwitcher', 'SidebarToggle'],
		api: ['SidebarLink', 'SidebarGroup', 'SidebarTone', 'SidebarCountTone', 'SwitcherEntry'],
		examples: [
			{
				file: 'SwitcherOpen',
				fill: true,
				title: 'Switcher open',
				note: 'Shown open, as it looks once triggered.',
				open: true,
				openHeight: 'lg'
			},
			{
				file: 'Counts',
				fill: true,
				title: 'Counts',
				note: "A number or a few words at the right of the row, under the label where they don't fit; a dot in the icon rail. Attention is amber, critical is red. Zero draws nothing."
			},
			{
				file: 'Menu',
				fill: true,
				title: 'A menu among the links',
				note: 'The row of a `SidebarMenu` looks like a link and follows the sidebar into the rail and the drawer.'
			},
			{
				file: 'Expanded',
				fill: true,
				title: 'Expanded',
				note: 'Hidden below md, where it becomes the drawer.'
			},
			{
				file: 'Tone',
				fill: true,
				title: 'A page set apart',
				note: "A link's `tone` colours it while it is active, for a page that should not pass for the rest: a sandbox, a danger zone."
			},
			{
				file: 'Rail',
				fill: true,
				title: 'Icon rail',
				note: 'Group headings turn into rules and each link shows its label in a tooltip.'
			},
			{
				file: 'NoIcons',
				fill: true,
				title: 'Links without icons',
				note: "The rail shows the label's first letter. Expand it to see the labels line up."
			},
			{
				file: 'TextOnly',
				fill: true,
				title: 'Text only',
				note: 'When no link has an icon, the expanded sidebar keeps no room for one. The rail still shows initials.'
			},
			{
				file: 'Drawer',
				title: 'Drawer',
				note: 'A host shows its own menu button below md; this one opens the real drawer at any width.'
			}
		]
	},
	{
		slug: 'breadcrumb',
		name: 'Breadcrumb',
		group: 'Navigation',
		summary:
			'The trail from the root to the current page, for a top bar. A crumb with an `href` is a link and the last is the current page. Below the sm breakpoint only the last shows.',
		components: ['Breadcrumb'],
		api: ['Crumb'],
		examples: [
			{
				file: 'Basic',
				title: 'A link, a plain crumb and the current page',
				note: 'Narrow the window below sm to see only "Timber boards".'
			}
		]
	},
	{
		slug: 'settings-nav',
		name: 'SettingsNav',
		group: 'Navigation',
		summary:
			"The pages of an app's settings, in groups and with counts. Where it is narrow it is a rail; wider, as on a phone, it is a list of tall rows.",
		components: ['SettingsNav'],
		examples: [{ file: 'Widths', fill: true, title: 'As a rail and as a list' }]
	},
	{
		slug: 'pager',
		name: 'Pager',
		group: 'Navigation',
		summary:
			'First page and Next page, for a list read by cursor; with `page` and `pages` Previous page and a "Page 3 of 12" count; or with `offset`, `limit` and `total` "1 to 11 of 214" and icon buttons. A URL makes a control a link and a function makes it a button; without either it is disabled.',
		components: ['Pager'],
		examples: [
			{
				file: 'Offset',
				fill: true,
				title: 'By offset',
				note: 'First and Last appear with more than two pages, and one page draws nothing. An offset past the end goes back to the last page through `onpage`; with `pageHref` the links lead there.'
			},
			{
				file: 'Callbacks',
				title: 'With callbacks',
				note: 'Both are disabled while a page loads, and keep the keyboard focus.'
			},
			{
				file: 'Links',
				title: 'With links',
				note: 'In SvelteKit, options such as `data-sveltekit-noscroll` go on the Pager itself.'
			},
			{
				file: 'Counted',
				title: 'With a page count',
				note: 'With `page` and `pages` the Pager shows Previous, the count and Next, and draws nothing when there is one page.'
			}
		]
	},
	{
		slug: 'bottom-nav',
		name: 'BottomNav',
		group: 'Mobile',
		summary:
			"Up to five destinations along the bottom of a phone, hidden from `md` up, while the keyboard is up and while a `SaveBar` shows. Toasts stay clear of it, but a `PillDock` would lie over it, so a page has one or the other. Put it last in a column as high as the window or in a page that scrolls as a whole, or in `AppShell`'s `bottom`. Its items are links, so a mouse, a keyboard and a screen reader use them as they are; on a wider window give the same destinations in a sidebar or a top bar. Import it from `ky-components/mobile`.",
		components: ['BottomNav'],
		api: ['BottomNavItem'],
		examples: [
			{
				file: 'Basic',
				title: 'Five destinations',
				note: 'Shown here at every width by `md:block`. It has a count past 99, a dot and a label too long for its place.'
			},
			{
				file: 'InAppShell',
				title: 'In AppShell',
				page: true,
				note: 'On a phone the bar has the places used most and the drawer has all of them.'
			},
			{
				file: 'InPage',
				title: 'Under a page that scrolls',
				page: true,
				note: 'The bar leaves while the keyboard is up.'
			}
		]
	},
	{
		slug: 'long-press',
		name: 'longPress',
		group: 'Mobile',
		summary:
			'An attachment that reports a finger or a pen held still on an element, and keeps the click, the text selection and the menu of the browser that the same touch would bring. A mouse, a keyboard and a screen reader never hold, so give what a hold does a visible control as well, such as a `Menu` in the row. A press on a text field in the element, or on something in it with `data-no-drag`, is left alone. Import it from `ky-components/mobile`.',
		components: [],
		api: ['longPress', 'LongPressOptions'],
		examples: [
			{
				file: 'Basic',
				title: "A row's actions",
				fill: true,
				note: 'Hold a row on a phone for a sheet of its actions, or tap it to follow its link. The button at the end of the row has the same actions for everyone else.'
			},
			{
				file: 'Haptic',
				title: 'With a vibration',
				note: "The pin button does what a hold does. `haptic` is the app's own: this one calls `navigator.vibrate`, which a browser may refuse until the page has been tapped, and an app in a native shell passes its own function."
			}
		]
	},
	{
		slug: 'swipe-row',
		name: 'SwipeRow',
		group: 'Mobile',
		summary:
			"A row that a swipe to the left acts on: it takes the row away, or reveals one or two actions. Put it in the list's own `<li>`. A mouse, a keyboard and a screen reader do not swipe, so give each action a visible control as well, such as a remove button or a `Menu` in the row; only the app can offer it. Put `data-no-drag` on something in the row that is dragged itself. `RowItem` can't go in it, since it is an `<li>` of its own: lay the row out by hand, as here. Import it from `ky-components/mobile`.",
		components: ['SwipeRow'],
		api: ['SwipeAction'],
		examples: [
			{
				file: 'Dismiss',
				title: 'Swipe away',
				fill: true,
				note: 'The button in each row removes it too. The toast offers to undo it, and times out, so an app gives a removed thing some other way back as well.'
			},
			{
				file: 'Actions',
				title: 'Swipe for actions',
				fill: true,
				note: 'The menu at the end of each row has the same actions.'
			},
			{
				file: 'Nested',
				title: 'Among other gestures',
				page: true,
				note: 'In a `PullToRefresh`, beside things that scroll sideways and in a `Sheet`. Pulling needs the page at its top, so try it on the full page.'
			}
		]
	},
	{
		slug: 'pull-to-refresh',
		name: 'PullToRefresh',
		group: 'Mobile',
		summary:
			"Goes around the content of something that scrolls, and refreshes it when a finger pulls down from the top. A mouse, a keyboard and a screen reader do not pull, so give them a refresh button as well, which only the app can place: have it call the component's `start`, through `bind:this`, which does what a pull does. Tell the reader why a refresh failed, as with a toast: the indicator only says that it did. Put `data-no-drag` on something in the content that is dragged itself, such as a list to sort. Import it from `ky-components/mobile`.",
		components: ['PullToRefresh'],
		examples: [
			{
				file: 'Basic',
				title: 'With a button',
				page: true,
				note: 'The button calls `start`, so it shows the same indicator and announces the same as a pull. Pulling works when everything around the list is at its top, so try it on the full page.'
			},
			{
				file: 'Outcomes',
				title: 'Slow and failing',
				page: true,
				note: 'A quick refresh still shows for half a second.'
			}
		]
	},
	{
		slug: 'split-view',
		name: 'SplitView',
		group: 'Mobile',
		summary:
			"A list with what is open beside it, or one of the two at a time where the space is narrower than 44rem. It fills its parent, and each pane scrolls by itself. With one pane, the phone's or the browser's Back leaves the detail, and a mouse, a keyboard and a screen reader also have the back button above it. Opening is up to the app, so make each row a button or a link. Import it from `ky-components/mobile`.",
		components: ['SplitView'],
		examples: [
			{
				file: 'Basic',
				title: 'A list and a letter',
				fill: true,
				note: 'Both panes where the example has 44rem, as in a wide window; one at a time where it is narrower.'
			},
			{
				file: 'Screen',
				title: 'A whole screen',
				page: true,
				note: 'In `AppShell` with a `BottomNav`, with a `PullToRefresh` in the list and a refresh button in the top bar.'
			},
			{
				file: 'Routed',
				title: 'Opened by the address',
				page: true,
				note: "The address says what is open. In SvelteKit, take `open` from `page.params`, have `onclose` call `goto` with the list's address and `{ reset: false }`, so that the focus returns to the row (in SvelteKit 2, `{ keepFocus: true, noScroll: true }`), and set `history={false}`, since the address already gives Back its step."
			}
		]
	},
	{
		slug: 'field',
		name: 'Field',
		group: 'Forms',
		summary:
			'A label, an optional hint and the control it names. `error` shows a message under the control, marks it invalid and describes it; `required` adds a mark and marks the control required. Input, Textarea and the other controls here read both without wiring ids.',
		components: ['Field'],
		examples: [
			{ file: 'Basic', title: 'Around an Input' },
			{
				file: 'Required',
				title: 'Required and with an error',
				note: 'The message is in a live region, so a screen reader announces it when it appears.'
			},
			{
				file: 'HiddenLabel',
				title: 'Hidden label',
				note: "`hideLabel` keeps the label as the control's name and draws nothing. Here the button beside it supplies the context."
			},
			{
				file: 'Form',
				title: 'A form that shows its errors after a submit',
				note: 'Press Save with the fields empty. `novalidate` turns off the checks the browser would do for `required`, so the form shows its own messages.'
			}
		]
	},
	{
		slug: 'input',
		name: 'Input',
		group: 'Forms',
		summary: 'A text input that takes every attribute of the native element.',
		components: ['Input'],
		examples: [
			{
				file: 'Table',
				title: 'States',
				fill: true,
				note: '`size="sm"` is the second row. Hover and Focus are held still by `data-show`, an attribute of this site and not of the library. A phone or a touch screen makes every one at least 44 px high, with 16 px text so that iOS does not zoom in.'
			},
			{
				file: 'States',
				title: 'Bound, read only, disabled, invalid, number',
				note: '`aria-invalid="true"` alone gives the red border, with or without a Field.'
			}
		]
	},
	{
		slug: 'textarea',
		name: 'Textarea',
		group: 'Forms',
		summary:
			'A multi-line text input that matches Input and takes every attribute of the native element.',
		components: ['Textarea'],
		examples: [{ file: 'States', title: 'Bound, read only, disabled, invalid' }]
	},
	{
		slug: 'file-input',
		name: 'FileInput',
		group: 'Forms',
		summary:
			'A file input that matches Input and takes every attribute of the native element. Bind `files` to read the choice. The button and the "No file chosen" text are the browser\'s own, in the user\'s language, and cannot be reworded.',
		components: ['FileInput'],
		examples: [
			{ file: 'States', title: 'Bound, multiple, disabled' },
			{
				file: 'InField',
				title: 'Required, with an error',
				note: 'The error clears once a file is chosen.'
			}
		]
	},
	{
		slug: 'copy-field',
		name: 'CopyField',
		group: 'Forms',
		summary:
			'A read-only value in monospace with a button that copies it, for a code the user has to paste somewhere else. The button turns to a tick and its tooltip says "Copied" for two seconds. It needs a `TooltipProvider` above it.',
		components: ['CopyField'],
		examples: [
			{
				file: 'Basic',
				title: 'Inside a Field',
				note: 'The `Field` label names the input. Focusing the input selects the whole value.'
			}
		]
	},
	{
		slug: 'select',
		name: 'Select',
		group: 'Forms',
		summary:
			'A pick-one dropdown on bits-ui. On a phone or a touch screen the list is a sheet, unless `sheet` is false.',
		components: ['Select'],
		examples: [
			{ file: 'Open', title: 'Open', note: 'Shown open, as it looks once triggered.', open: true },
			{ file: 'Basic', title: 'In a Field, disabled', note: 'The selected value is bound.' },
			{
				file: 'Clearable',
				title: 'Clearable',
				note: 'The clear button is named "Clear" plus the label, and focus returns to the select.'
			},
			{ file: 'Invalid', title: 'Required, with an error, and invalid by attribute' },
			{
				file: 'LongLabels',
				title: 'Long labels',
				note: 'The list is as wide as its longest label, up to the width of the window. Past that the labels wrap.'
			}
		]
	},
	{
		slug: 'native-select',
		name: 'NativeSelect',
		group: 'Forms',
		summary:
			'The native `<select>` with the look of an Input. A phone opens its own picker for it; `Select` draws its own list.',
		components: ['NativeSelect'],
		examples: [
			{
				file: 'Table',
				title: 'States',
				fill: true,
				note: '`size="sm"` is the second row. Hover and Focus are held still by `data-show`, an attribute of this site and not of the library. A phone or a touch screen makes every one at least 44 px high, with 16 px text so that iOS does not zoom in.'
			},
			{
				file: 'Basic',
				title: 'Items, a placeholder and option groups',
				note: 'Pass `items`, or `<option>`s and `<optgroup>`s as children.'
			},
			{
				file: 'InField',
				title: 'In a required Field with an error',
				note: 'A required select cannot go back to its placeholder, and the browser asks for a choice on submit.'
			}
		]
	},
	{
		slug: 'checkbox',
		name: 'Checkbox',
		group: 'Forms',
		summary:
			'A checkbox with a label, on bits-ui, with two states. Inside a `Field` the field names it together with its own text.',
		components: ['Checkbox'],
		examples: [
			{
				file: 'Table',
				title: 'States',
				fill: true,
				note: 'Hover and press reach the box from anywhere on its row. Hover, Pressed and Focus are held still by `data-show`, an attribute of this site and not of the library.'
			},
			{
				file: 'Description',
				title: 'Description and lone boxes',
				note: 'A press on the `description` toggles the box. On a phone or a touch screen a box with no text is pressed over 44 px, so set such boxes 44 px apart from centre to centre (a gap of about 24 px) for each to have all of it.'
			},
			{
				file: 'States',
				title: 'Bound, disabled, invalid, unlabelled',
				note: 'The box has the control radius, up to 0.375rem. A theme sets another with `--ky-radius-check`.'
			},
			{ file: 'InField', title: 'In a required Field with an error' }
		]
	},
	{
		slug: 'switch',
		name: 'Switch',
		group: 'Forms',
		summary:
			'An on or off setting that takes effect as it is flipped, on bits-ui. Inside a `Field` the field names it together with its own text.',
		components: ['Switch'],
		examples: [
			{
				file: 'Table',
				title: 'States',
				fill: true,
				note: 'Hover and press reach the switch from anywhere on its row. Hover, Pressed and Focus are held still by `data-show`, an attribute of this site and not of the library. A busy switch keeps its focus. A phone or a touch screen presses a switch over at least 44 px.'
			},
			{
				file: 'Rows',
				title: 'Settings in rows',
				note: 'With `w-full`, `flex-row-reverse` and `justify-between` as its `class`, the switch is at the end of its row. The second one is saved first and flipped when the save answers.'
			},
			{
				file: 'InField',
				title: 'In a Field and a form',
				note: 'It is submitted while on, and a reset turns it off.'
			}
		]
	},
	{
		slug: 'radio-group',
		name: 'RadioGroup',
		group: 'Forms',
		summary:
			'A choice of one, on bits-ui. `RadioGroup` holds the value and each `Radio` in it may sit anywhere inside, in table rows or list rows. Arrow keys move between the radios and, once one is chosen, choose; Space chooses; Tab enters and leaves the group.',
		components: ['RadioGroup', 'Radio'],
		examples: [
			{
				file: 'Table',
				title: 'States',
				fill: true,
				note: 'Hover and press reach the circle from anywhere on its row. Hover, Pressed and Focus are held still by `data-show`, an attribute of this site and not of the library. A radio with no text is pressed over 44 px on a phone, as a `Checkbox` is, so set such radios 44 px apart from centre to centre.'
			},
			{ file: 'States', title: 'Bound, disabled, invalid, unlabelled' },
			{ file: 'InField', title: 'In a required Field with an error' },
			{
				file: 'Rows',
				fill: true,
				title: 'Rows of text',
				note: 'A `children` snippet is part of the label. The link beside it is not.'
			},
			{
				file: 'InTable',
				fill: true,
				title: 'In tables',
				note: 'One group around two tables and a field. A radio in a row is named by a `<label for>` in another cell or by `aria-label`.'
			},
			{
				file: 'Form',
				title: 'In a form',
				note: 'Submit with nothing chosen and the browser asks for a choice.'
			}
		]
	},
	{
		slug: 'slider',
		name: 'Slider',
		group: 'Forms',
		summary:
			'A value picked along a line, on a native range input. `onslide` follows the thumb and `oncommit` comes once when it is let go.',
		components: ['Slider'],
		examples: [
			{
				file: 'Table',
				title: 'States',
				fill: true,
				note: 'The `accent` and `ink` tones. Hover, Pressed and Focus are held still by `data-show`, an attribute of this site and not of the library. A phone or a touch screen makes every one 44 px high.'
			},
			{
				file: 'Overlay',
				title: 'A seek bar on a picture',
				fill: true,
				note: 'The position keeps going while the thumb is dragged; the slider shows the dragged value until it is let go.'
			},
			{ file: 'InField', title: 'In a Field and a form', note: 'A reset puts the values back.' }
		]
	},
	{
		slug: 'combobox',
		name: 'Combobox',
		group: 'Forms',
		summary:
			'A search-as-you-type picker, with a figure beside each row and an optional row snippet. On a phone or a touch screen the field opens a sheet with the search in it, unless `sheet` is false.',
		components: ['Combobox'],
		api: ['ChoiceItem'],
		examples: [
			{ file: 'Open', title: 'Open', note: 'Shown open, as it looks once triggered.', open: true },
			{
				file: 'Basic',
				title: 'Notes and a disabled item',
				note: 'Click the field or type to open the list.'
			},
			{
				file: 'LongLabels',
				title: 'Long labels',
				note: 'The list is as wide as the field, and a label that does not fit ends in an ellipsis.',
				open: true
			},
			{ file: 'CustomRow', title: 'Custom rows' },
			{ file: 'Clearable', title: 'Clearable, with an error once cleared' },
			{
				file: 'HostSearch',
				title: 'Host-side search',
				note: 'A simulated search, debounced, ignoring stale answers. Typing "fail" shows the error state.'
			},
			{
				file: 'InForm',
				title: 'With a Select, in a form in a Modal',
				note: 'On a phone each list is a sheet over the form’s sheet.'
			}
		]
	},
	{
		slug: 'setting-row',
		name: 'SettingRow',
		group: 'Forms',
		summary:
			'One setting: its label and description at the left, its control at the right, under a line. It names the control, a click on the label focuses or toggles it, and the control goes under the text where it does not fit.',
		components: ['SettingRow'],
		examples: [
			{
				file: 'Kinds',
				fill: true,
				title: 'Fields, choices, buttons and values',
				note: '`wide` is for a text field or segments. `saved` shows a passing mark beside a control that saves at once.'
			}
		]
	},
	{
		slug: 'settings-section',
		name: 'SettingsSection',
		group: 'Forms',
		summary:
			'A titled group of setting rows. Something with its own status and test goes in a `Panel` inside it.',
		components: ['SettingsSection'],
		examples: [{ file: 'Basic', fill: true, title: 'Rows, and an object with its own box' }]
	},
	{
		slug: 'save-bar',
		name: 'SaveBar',
		group: 'Forms',
		summary:
			"The bar for a group of fields that is saved together. It appears once something has changed, stays in view at the foot of the page's column and takes the window's bottom edge on a phone. When it goes, the focus returns to where it came from. In Chrome before 129, Firefox before 133 and Safari 18.3 and earlier, a phone shows it at the end of the page instead.",
		components: ['SaveBar'],
		examples: [
			{ file: 'States', fill: true, title: 'Changed, saving and failed' },
			{
				file: 'Blocked',
				fill: true,
				title: 'A value that can’t be saved, and another button',
				note: '`disabled` holds Save back and the field says why. `actions` are drawn before Discard.'
			},
			{
				file: 'Profile',
				fill: true,
				page: true,
				title: 'A form',
				note: 'Change a field. The save is simulated, and fails when the name is "fail". `form` makes Save submit the form, so Enter in a field does too.'
			}
		]
	},
	{
		slug: 'create-form',
		name: 'createForm',
		group: 'Forms',
		summary:
			"The state of one form: whether it is sending, what went wrong, and a message per field. `fieldOf` tells it which field an app's error belongs to. Call it while a component is being set up.",
		components: [],
		api: ['createForm', 'Form', 'FormOptions'],
		examples: [
			{
				file: 'Fields',
				title: 'Checks and refusals',
				note: "`check` shows the form's own checks; `run` shows what the server refused, at the field it names or at the form. A second submit while busy does nothing."
			}
		]
	},
	{
		slug: 'create-search',
		name: 'createSearch',
		group: 'Forms',
		summary:
			'A search as its text is typed: debounced, and only the answer to the last question is used. Bind `search.query` to any input. Call it while a component is being set up.',
		components: [],
		api: ['createSearch', 'Search', 'SearchOptions'],
		examples: [
			{
				file: 'Basic',
				title: 'A list under an input',
				note: 'The old results stay while the next are on their way. Type "fail" for an error.'
			}
		]
	},
	{
		slug: 'search-field',
		name: 'SearchField',
		group: 'Forms',
		summary:
			'A search input with its icon and a button that clears it. `label` is its name. With `shortcut`, `/` focuses it from elsewhere on the page. Takes every attribute of a native input; `class` sizes the box around it.',
		components: ['SearchField'],
		examples: [
			{
				file: 'Basic',
				title: 'Over a list',
				note: 'Press / while not typing. The key is drawn only on a desktop, and not while the field is focused or filled.'
			}
		]
	},
	{
		slug: 'command-palette',
		name: 'CommandPalette',
		group: 'Forms',
		summary:
			'A dialog to jump or search from, opened by `shortcut` (`mod+k`) or by binding `open`. The app fills `groups` for `query` and does the matching. Arrows, Home, End and Enter work from the input. An item with `href` is a link. On a phone it takes the whole screen, and Back closes it unless `history` is false.',
		components: ['CommandPalette'],
		api: ['PaletteItem', 'PaletteGroup'],
		examples: [
			{
				file: 'Basic',
				title: 'Pages and actions',
				note: '"Pin this page" returns false from `onselect`, so the palette stays open. Ctrl or Command opens a link in a new tab.'
			},
			{
				file: 'Search',
				title: 'Results from a server',
				note: '`createSearch` asks, `loading` shows that it is, and a group\'s `note` says what is still coming. The second group answers later than the first. Type "fail".'
			},
			{
				file: 'Failed',
				title: 'A search that failed',
				note: '`error` is shown under the rows that are there, and in place of `empty` when there are none. Type "ord", then "lamp".'
			},
			{
				file: 'Panel',
				title: 'Its own rows and panel',
				note: '`row` draws each result, and `children` takes the place of the list for the next step.'
			}
		]
	},
	{
		slug: 'stat-row',
		name: 'StatRow',
		group: 'Data',
		summary:
			"A page's headline figures in one flat row with dividers: a label, the value and one muted note. Figures that don't fit go onto another line, so that a value breaks inside a word only when the word is wider than the whole row. Below the md breakpoint there are two to a line where they fit.",
		components: ['StatRow'],
		api: ['Stat'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'Detail, warn, exact and tone',
				note: 'Hover a value for its exact figure and the info mark for its detail. A warning replaces the note.'
			},
			{
				file: 'Long',
				fill: true,
				title: 'Long values',
				note: 'Narrow the window: the figures wrap before a value breaks.'
			}
		]
	},
	{
		slug: 'toolbar',
		name: 'Toolbar',
		group: 'Data',
		summary:
			"A list page's head: search, filters, order and how many there are. Under the `md` breakpoint the filters and order are in a sheet, opened by a button that counts the filters.",
		components: ['Toolbar'],
		examples: [
			{ file: 'Items', fill: true, page: true, title: 'A list page' },
			{
				file: 'Repairs',
				fill: true,
				title: 'A short list, with an action',
				note: 'The search field is named by `searchLabel` and shows the shorter `searchPlaceholder`.'
			},
			{ file: 'Empty', fill: true, title: 'Nothing found' }
		]
	},
	{
		slug: 'table',
		name: 'Table',
		group: 'Data',
		summary:
			'A dense table. With a column model it sizes its own columns, renders a sortable header and lets columns be dragged; without one it is a plain table for `Th` and `Td`.',
		components: ['Table', 'Th', 'Td', 'Tr'],
		api: ['TableColumn'],
		examples: [
			{
				file: 'Figures',
				fill: true,
				title: 'Many figures',
				note: 'With `bleed` the text lines up with the page and the rows reach past it.'
			},
			{
				file: 'States',
				fill: true,
				title: 'Row states',
				note: '`Tr` takes `selected`, `linked` and `pressable`. Press a row anywhere, or go to one as a link from a notice would.'
			},
			{
				file: 'PhoneRows',
				fill: true,
				title: 'Two lines on a phone',
				note: 'With `phone="rows"` and a `phone` on its cells, the same table is a list of two-line rows below `md`. Narrow the window.'
			},
			{
				file: 'Dense',
				fill: true,
				title: 'Wide and dense',
				note: '12 px cells in a table as wide as its figures. With `class="overflow-visible"` the page scrolls it and the header sticks to the page.'
			},
			{
				file: 'Columns',
				fill: true,
				title: 'Column model',
				note: 'Sortable and resizable. The table reports a sort and the example applies it. The header is sticky, so the table needs a height from its caller; the body scrolls under it.'
			},
			{
				file: 'Plain',
				fill: true,
				title: 'Plain table',
				note: '`Th` and `Td` take `align` and `numeric`.'
			},
			{
				file: 'RowHeaders',
				fill: true,
				title: 'Row headers',
				note: '`Th` with `scope="row"` names its row. It is drawn like a `Td` and does not stick.'
			},
			{
				file: 'Named',
				fill: true,
				title: 'Named table',
				note: "`tableLabel` is the `<table>`'s accessible name. `label` names only the scroll region, and only while it overflows."
			},
			{ file: 'Busy', fill: true, title: 'Busy', note: 'The body dims while rows are stale.' },
			{
				file: 'InDialog',
				title: 'In a dialog',
				note: 'A dialog is a raised layer, so the table says `surface="raised"` and its sticky header matches.'
			}
		]
	},
	{
		slug: 'record-list',
		name: 'RecordList',
		group: 'Data',
		summary: 'The stacked-card form of a table, for narrow screens.',
		components: ['RecordList'],
		api: ['RecordItem', 'RecordEntry'],
		examples: [{ file: 'Basic', fill: true, title: 'Cards with a footer' }]
	},
	{
		slug: 'row-list',
		name: 'RowList',
		group: 'Data',
		summary:
			'Records that are not a table: a title link, a muted meta line, a badge and a trailing action per row, with rules between rows.',
		components: ['RowList', 'RowItem'],
		examples: [
			{
				file: 'Figures',
				fill: true,
				title: 'With figures',
				note: '`value` and `note` at the end of the row, and `pressable` rows of a `bleed` list.'
			},
			{
				file: 'Basic',
				fill: true,
				title: 'A worklist',
				note: 'Only the title is a link; the last row has no `href`.'
			},
			{
				file: 'Opens',
				fill: true,
				title: 'Rows that open a dialog',
				note: 'With `onopen` the title is a button and a press anywhere in the row calls it. Use `href` instead for what has an address of its own, so that it can be opened in a new tab, copied and bookmarked.'
			},
			{
				file: 'Leading',
				fill: true,
				title: 'With an icon before the title',
				note: 'The second row is `pressable`, and with `target` opens in a new tab. A row without `leading` keeps its title at the edge.'
			},
			{
				file: 'Empty',
				fill: true,
				title: 'Empty',
				note: 'An empty list draws nothing, so the caller shows an `EmptyState` instead.'
			}
		]
	},
	{
		slug: 'description-list',
		name: 'DescriptionList',
		group: 'Data',
		summary:
			'Labels and values for the page of one record. Long values wrap. Below the sm breakpoint each value sits under its label.',
		components: ['DescriptionList'],
		api: ['DescriptionItem'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'Text, a figure, snippets and an empty value',
				note: 'An empty value is a dash, read out as "Empty".'
			}
		]
	},
	{
		slug: 'meter',
		name: 'Meter',
		group: 'Data',
		summary: 'A horizontal gauge built on the bits-ui meter.',
		components: ['Meter'],
		examples: [{ file: 'Basic', fill: true, title: 'Values and a width override' }]
	},
	{
		slug: 'status-badge',
		name: 'StatusBadge',
		group: 'Data',
		summary: 'A small label for a state, in neutral, good, warning and bad tones.',
		components: ['StatusBadge'],
		examples: [{ file: 'Tones', title: 'Tones' }]
	},
	{
		slug: 'order-book',
		name: 'OrderBook',
		group: 'Data',
		summary:
			'Two sides of price levels with cumulative depth bars, and a row between them for the spread or last price. Import it from `ky-components/market`.',
		components: ['OrderBook'],
		api: ['BookLevel', 'BookSide'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'Asks, bids and a middle row',
				note: 'The host supplies the formatters. Picking a level reports its side: an ask buys.'
			},
			{
				file: 'Exact',
				fill: true,
				title: 'Amounts past 2^53',
				note: 'Levels can be `bigint`. The totals are then summed in `bigint` and stay exact, where a `number` sum loses the last digits. Each formatter receives the type it was given.'
			}
		]
	},
	{
		slug: 'time-chart',
		name: 'TimeChart',
		group: 'Charts',
		summary:
			'A line over time, with an optional band around it, a second line and a reference. The value under the pointer or finger is shown, and the arrow keys and a screen reader step through the points. `height` sets its size. Import it from `ky-components/charts`.',
		components: ['TimeChart'],
		api: ['TimePoint'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'A band and a reference',
				note: 'Drag sideways or point at it; on a phone a vertical drag still scrolls the page. With the keyboard, focus it and use the arrows.'
			},
			{
				file: 'Compare',
				fill: true,
				title: 'Two lines',
				note: 'Press a name under the chart to dim the other line.'
			},
			{ file: 'Few', fill: true, title: 'No points, one point, all equal' },
			{ file: 'Negative', fill: true, title: 'Negative values' },
			{
				file: 'Gap',
				fill: true,
				title: 'A gap',
				note: 'A `value` of `null` breaks the line, and a lone point between gaps is a dot.'
			},
			{ file: 'Ranges', fill: true, title: 'Very large and very small values' },
			{
				file: 'Many',
				fill: true,
				title: '20,000 points',
				note: 'Only what the width can show is drawn. The lowest and highest values of each column stay.'
			},
			{
				file: 'ClockChange',
				fill: true,
				title: 'A day with a clock change',
				note: "Three days around 29 March 2026, when Europe's clocks move. Ticks follow the reader's clock."
			},
			{ file: 'Formats', fill: true, title: "The host's formats, in a narrow place" }
		]
	},
	{
		slug: 'line-chart',
		name: 'LineChart',
		group: 'Charts',
		summary:
			'Several series over time on one value axis, with a legend. Times where a series has no point say so in the tooltip. `height` sets its size. Import it from `ky-components/charts`.',
		components: ['LineChart'],
		api: ['LineSeries', 'TimePoint'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'Four series, one with a gap',
				note: 'Press a name to dim the others, and press it again to bring them back. `maxGap` leaves a hole where points are missing.'
			},
			{
				file: 'Many',
				fill: true,
				title: 'Ten series',
				note: 'There are eight series colours. The ninth series and on are faint ink.'
			},
			{ file: 'Seconds', fill: true, title: 'Ninety seconds' }
		]
	},
	{
		slug: 'donut',
		name: 'Donut',
		group: 'Charts',
		summary:
			'Parts of a whole as a ring, with something in the middle. A slice can be a link, and `hovered` can light the same one in a legend beside it. `class` sets its size. Import it from `ky-components/charts`.',
		components: ['Donut'],
		api: ['Slice'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'With a legend',
				note: 'Point at the ring or at a name. The ring takes the size its `class` gives it.'
			},
			{
				file: 'Links',
				fill: true,
				title: 'Slices that are links'
			},
			{
				file: 'Edge',
				fill: true,
				title: 'One slice, none and a tiny one'
			}
		]
	},
	{
		slug: 'columns',
		name: 'Columns',
		group: 'Charts',
		summary:
			'A bar for each period, stacked from its segments, upwards and downwards from zero. With `format` it has a value axis and its own tooltip. It is `h-40` high unless `class` says otherwise. Import it from `ky-components/charts`.',
		components: ['Columns'],
		api: ['Column', 'Segment'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'Values'
			},
			{
				file: 'Signed',
				fill: true,
				title: 'Up and down, stacked'
			},
			{
				file: 'CustomTip',
				fill: true,
				title: 'Its own tooltip, without an axis'
			},
			{
				file: 'Links',
				fill: true,
				title: 'Bars that are links',
				note: 'A link is as wide as its column, and a low bar can still be pressed.'
			},
			{
				file: 'Ticks',
				fill: true,
				title: 'Other text on the axis',
				note: '`tick` is what the axis says, here only at the start of a year. The tooltip has the `label`.'
			},
			{
				file: 'Dense',
				fill: true,
				title: 'A year of days'
			},
			{
				file: 'Empty',
				fill: true,
				title: 'No columns'
			}
		]
	},
	{
		slug: 'trend',
		name: 'Trend',
		group: 'Charts',
		summary:
			'A small filled line over days, with its lowest and highest value and its first and last day. `height` sets its size. Import it from `ky-components/charts`.',
		components: ['Trend'],
		api: ['TrendPoint'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'A month'
			},
			{
				file: 'Negative',
				fill: true,
				title: 'Below zero'
			},
			{
				file: 'Gap',
				fill: true,
				title: 'Days without a value',
				note: '`formatDay` writes the days, and `noData` says what a missing value means.'
			},
			{
				file: 'Few',
				fill: true,
				title: 'No days, one day, all zero'
			}
		]
	},
	{
		slug: 'chart-tip',
		name: 'ChartTip',
		group: 'Charts',
		summary:
			'The tooltip of a chart, for one you draw yourself. It goes in a positioned element, stays inside its width, and goes under the pointer where there is no room above.',
		components: ['ChartTip'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'On a bar',
				note: 'Point at a part of the bar, or tap it.'
			}
		]
	},
	{
		slug: 'chart-axes',
		name: 'Chart axes',
		group: 'Charts',
		summary:
			'The ticks, time labels and series colours the charts are drawn with, for a chart of your own. Import them from `ky-components/charts`.',
		components: [],
		api: ['valueTicks', 'timeTicks', 'timeLabel', 'seriesColour'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'Ticks for a few ranges',
				note: "Times follow the reader's clock."
			}
		]
	},
	{
		slug: 'price-line',
		name: 'PriceLine',
		group: 'Charts',
		summary:
			"A price's course as a small line, for a table cell or beside a figure. A dashed line marks the first price. `label` is all of its accessible name. Import it from `ky-components/market`.",
		components: ['PriceLine'],
		examples: [
			{ file: 'Basic', title: 'Up, down and unchanged' },
			{ file: 'Edge', title: 'One price, all equal, none and very large ones' },
			{ file: 'Table', fill: true, title: 'In a table', note: '`class` sets another size.' }
		]
	},
	{
		slug: 'price-chart',
		name: 'PriceChart',
		group: 'Charts',
		summary:
			'Candles over time with a volume strip, that pan, zoom and ask for older history as you go back. The host passes the candles and formats them; the chart fetches nothing. For another market, recreate it with `{#key}`. Its buttons need a `TooltipProvider` above it. Import it from `ky-components/market`.',
		components: ['PriceChart'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'A choice of interval',
				note: 'While the candles of a new interval are fetched, pass `loading`. Drag sideways to pan, Ctrl or Cmd with the wheel to zoom, or pinch. On a phone a tap reads a candle, holding and sliding reads one after another, and a vertical drag scrolls the page.'
			},
			{
				file: 'Older',
				fill: true,
				title: 'Older history',
				note: '`onolder` is called as the view nears the first candle. The second request fails once.'
			},
			{
				file: 'Live',
				fill: true,
				title: 'New trades',
				note: 'While a candle is read or pressed, the view and the price scale stay, and a latest price off the scale is marked at its edge. A mouse left lying lets go after five seconds.'
			},
			{
				file: 'Header',
				fill: true,
				title: 'Figures over the chart',
				note: '`onread` says which candle is read; the page shows the newest one otherwise. Its class sets a height for a phone and one from `sm` up.'
			},
			{ file: 'Few', fill: true, title: 'No trades, one candle, all equal' },
			{
				file: 'Gap',
				fill: true,
				title: 'Intervals without trades',
				note: '`now` draws the intervals since the last candle.'
			},
			{ file: 'Scales', fill: true, title: 'Very large and very small prices, no volume' },
			{
				file: 'Many',
				fill: true,
				title: '20,000 candles',
				note: 'With `wheelZoom`, the plain wheel zooms.'
			},
			{ file: 'States', fill: true, title: 'Loading and failed' }
		]
	},
	{
		slug: 'depth-chart',
		name: 'DepthChart',
		group: 'Charts',
		summary:
			"What rests in an order book, as running totals out from each side's best price: bids to the left, asks to the right, read by pointer, finger or keyboard. Import it from `ky-components/market`.",
		components: ['DepthChart'],
		examples: [
			{ file: 'Basic', fill: true, title: 'A book' },
			{
				file: 'Live',
				fill: true,
				title: 'Changing while it is read',
				note: 'A level being read keeps its price. The prices stay where they are, unless every level has left them, and the amounts only grow until the reading ends.'
			},
			{ file: 'Edge', fill: true, title: 'One side, one level, crossed and empty' },
			{
				file: 'Header',
				fill: true,
				title: 'With the spread over it',
				note: 'The page works out the spread. Its class sets a height for a phone and one from `sm` up.'
			},
			{ file: 'Exact', fill: true, title: '18 decimals and very large amounts' }
		]
	},
	{
		slug: 'market-helpers',
		name: 'Market helpers',
		group: 'Charts',
		summary:
			"Candles read in pages and polled, and round prices for an axis. Prices are `bigint` in the host's smallest unit, so they stay exact. Import them from `ky-components/market`.",
		components: [],
		api: [
			'Candle',
			'CandleHistory',
			'prependCandles',
			'refreshCandles',
			'closes',
			'priceTicks',
			'decimals'
		],
		examples: [
			{
				file: 'History',
				fill: true,
				title: 'Pages in front and polls at the end',
				note: 'An interval without trades is not held; `closes` fills it at the last close.'
			},
			{ file: 'Ticks', fill: true, title: 'Round prices' }
		]
	},
	{
		slug: 'cover',
		name: 'Cover',
		group: 'Media',
		summary:
			'The picture of a film, a series or an album in a frame of a fixed shape. Without one it writes the title on a gradient made from it, the same for the same title. It has no width of its own. Import it from `ky-components/media`.',
		components: ['Cover'],
		api: ['CoverShape'],
		examples: [
			{ file: 'Shapes', title: 'The four shapes' },
			{
				file: 'Generated',
				title: 'Without a picture',
				fill: true,
				note: 'White text reads at 4.5:1 or more on the gradient of every hue.'
			},
			{
				file: 'Fit',
				title: 'Pictures of another shape',
				note: 'A picture is cropped to the frame unless `fit` is `contain`. One that fails to load leaves the title.'
			},
			{
				file: 'Mosaic',
				title: 'A square of several',
				note: 'For a playlist. With only two, the other two quarters show the gradient.'
			}
		]
	},
	{
		slug: 'media-card',
		name: 'MediaCard',
		group: 'Media',
		summary:
			'A `Cover` with a title, a line or two under it and marks on the picture: progress, a tick, a count, a badge. The whole card is one link; a `menu` beside the title stays outside it. It has no width of its own. Import it from `ky-components/media`.',
		components: ['MediaCard'],
		examples: [
			{ file: 'Cards', title: 'Cards', fill: true },
			{
				file: 'Marks',
				title: 'Marks',
				fill: true,
				note: 'Every mark reads on a white picture. A screen reader hears them after the title and the lines under it.'
			},
			{
				file: 'Menu',
				title: 'With a menu',
				note: 'These cards act through `onclick` instead of linking.'
			}
		]
	},
	{
		slug: 'shelf',
		name: 'Shelf',
		group: 'Media',
		summary:
			'A row that scrolls sideways under a heading, with arrows where the pointer is fine. Only the cards near the view are in the page. Needs a `TooltipProvider`. Import it from `ky-components/media`.',
		components: ['Shelf'],
		examples: [
			{
				file: 'Rows',
				title: 'Rows',
				fill: true,
				note: 'The first has 5,000 items. `itemWidth` and `itemWidthPhone` size the others.'
			},
			{
				file: 'Page',
				title: 'Across a page',
				page: true,
				fill: true,
				note: "With the page's padding as `inset`, the cards run off the edge and line up with the heading at rest."
			}
		]
	},
	{
		slug: 'virtual-grid',
		name: 'VirtualGrid',
		group: 'Media',
		summary:
			'A grid of thousands of items, all of one height, with only those near the view in the page. It follows the nearest ancestor that scrolls, or the window, and `scrollToIndex(index)` jumps to an item. Import it from `ky-components/media`.',
		components: ['VirtualGrid'],
		examples: [
			{
				file: 'InBox',
				title: 'In a box that scrolls',
				fill: true,
				note: 'The focused card stays in the page when it scrolls away, so Tab goes on from it.'
			},
			{
				file: 'Page',
				title: 'Following the window',
				page: true,
				fill: true,
				note: '`onrange` says which items are drawn, to load them by the page.'
			}
		]
	},
	{
		slug: 'jump-bar',
		name: 'JumpBar',
		group: 'Media',
		summary:
			'A column of letters, years or other marks beside a long list. A press or a drag jumps, and the arrow keys move along it. Import it from `ky-components/media`.',
		components: ['JumpBar'],
		api: ['JumpMark'],
		examples: [
			{
				file: 'Library',
				title: 'Beside 5,000 cards',
				fill: true,
				note: 'The bar follows the grid through `onview`. Letters with nothing under them are disabled.'
			},
			{
				file: 'Short',
				title: 'Short, and other marks',
				note: 'Where the labels would overlap, only some are written and the rest are dots. The second bar groups its years by what `oncapacity` says fits.'
			}
		]
	},
	{
		slug: 'equaliser',
		name: 'Equaliser',
		group: 'Media',
		summary:
			'Three bars that move while something plays, in the colour of the text around them. They stand still when paused and under reduced motion. Import it from `ky-components/media`.',
		components: ['Equaliser'],
		examples: [{ file: 'Playing', title: 'Playing and paused' }]
	},
	{
		slug: 'skip-button',
		name: 'SkipButton',
		group: 'Media',
		summary:
			'A button that skips back or on by a number of seconds, written inside its arrow. Needs a `TooltipProvider`. Import it from `ky-components/media`.',
		components: ['SkipButton'],
		examples: [
			{ file: 'Sizes', title: 'Sizes' },
			{ file: 'OnPicture', title: 'On a picture', fill: true }
		]
	},
	{
		slug: 'volume-control',
		name: 'VolumeControl',
		group: 'Media',
		summary:
			'A speaker button that mutes, and a slider. Moving the slider ends the mute. Needs a `TooltipProvider`. Import it from `ky-components/media`.',
		components: ['VolumeControl'],
		examples: [
			{ file: 'Basic', title: 'With bound volume' },
			{ file: 'OnPicture', title: 'On a picture', fill: true }
		]
	},
	{
		slug: 'seek-bar',
		name: 'SeekBar',
		group: 'Media',
		summary:
			'The time of a film or a track: a slider with its chapters, its clocks, and a bubble with the time and picture under the pointer. It plays nothing; the host gives it `position` and seeks on `onseek`. All times are in seconds. Import it from `ky-components/media`.',
		components: ['SeekBar'],
		api: ['Chapter', 'SeekImages'],
		examples: [
			{
				file: 'Preview',
				title: 'With chapters and pictures',
				fill: true,
				note: 'Arrow keys move by `step`, Page Up and Page Down by a tenth. A press on the right clock switches between the length and the time left. The two buttons seek from outside the bar, which shows where with `previewAt`.'
			},
			{ file: 'Below', title: 'Clocks below, and an unknown length' },
			{
				file: 'Book',
				title: 'A book at another speed',
				note: 'With `rate` the time left is what it takes at that speed. `middle` goes between the clocks, and `buffered` can name the parts that are loaded.'
			},
			{ file: 'OnPicture', title: 'On a picture', fill: true },
			{
				file: 'VideoPlayer',
				title: 'The parts as a video player',
				fill: true,
				note: "The picture, the timer and what a button does are the example's own. Choose the Credits chapter for `UpNext`."
			},
			{ file: 'MusicPlayer', title: 'The parts as a music player', fill: true }
		]
	},
	{
		slug: 'chapter-list',
		name: 'ChapterList',
		group: 'Media',
		summary:
			'The chapters of a film or a book, with the current one marked. Its box scrolls to it, unless the reader has scrolled away. Import it from `ky-components/media`.',
		components: ['ChapterList'],
		api: ['Chapter'],
		examples: [
			{ file: 'Basic', title: 'In a box', fill: true },
			{ file: 'OnPicture', title: 'On a picture', fill: true }
		]
	},
	{
		slug: 'queue-row',
		name: 'QueueRow',
		group: 'Media',
		summary:
			"One entry of a queue or a track list, with its picture, title and length, and room for actions. The `<li>` is the host's. Import it from `ky-components/media`.",
		components: ['QueueRow'],
		examples: [
			{ file: 'Queue', title: 'A queue', fill: true },
			{
				file: 'Reorder',
				title: 'A queue to put in order',
				note: 'The moving is the example’s own. `aria-describedby` reaches the button, so that a screen reader gives the hint with each row.'
			},
			{ file: 'OnPicture', title: 'On a picture', fill: true }
		]
	},
	{
		slug: 'up-next',
		name: 'UpNext',
		group: 'Media',
		summary:
			'What plays after this, with the seconds left and buttons to start it now or to stay. The host counts. Needs no live region around it: it announces its title once. Import it from `ky-components/media`.',
		components: ['UpNext'],
		api: ['CoverShape'],
		examples: [
			{ file: 'Counting', title: 'Counting down' },
			{ file: 'OnPicture', title: 'On a picture', fill: true }
		]
	},
	{
		slug: 'synced-lyrics',
		name: 'SyncedLyrics',
		group: 'Media',
		summary:
			'The words of a song, following the playing where the lines have times. Scrolling stops the following until the reader goes back to the current line, by hand or with the button. Import it from `ky-components/media`.',
		components: ['SyncedLyrics'],
		api: ['LyricLine'],
		examples: [
			{ file: 'Synced', title: 'Following', fill: true },
			{ file: 'Plain', title: 'Without times', fill: true },
			{ file: 'OnPicture', title: 'On a picture', fill: true }
		]
	},
	{
		slug: 'pill-dock',
		name: 'PillDock',
		group: 'Media',
		summary:
			'Holds the pills that float at the bottom of the window, one over the other on a phone and side by side where there is room. They go while a `SaveBar` shows. Import it from `ky-components/media`.',
		components: ['PillDock'],
		examples: [
			{ file: 'Basic', title: 'Holding two pills', fill: true },
			{
				file: 'Whole',
				title: 'With a save bar',
				fill: true,
				page: true,
				note: 'Change a field: the pills go while the `SaveBar` shows.'
			}
		]
	},
	{
		slug: 'player-pill',
		name: 'PlayerPill',
		group: 'Media',
		summary:
			'What is playing, as a pill with buttons to pause and go on. It can take a picture’s colour and stay readable. With buttons it needs a `TooltipProvider`. Import it from `ky-components/media`.',
		components: ['PlayerPill'],
		examples: [
			{ file: 'Playing', title: 'Playing' },
			{
				file: 'Book',
				title: 'A book, and what goes wrong',
				note: '`actions` sits after the play button. `error` takes the place of the line under the title and the tint, and is announced.'
			},
			{ file: 'Tints', title: 'Tinted' },
			{
				file: 'Link',
				title: 'Without buttons',
				note: 'Without `onplaypause` and `onnext` it is one link.'
			}
		]
	},
	{
		slug: 'place-menu',
		name: 'PlaceMenu',
		group: 'Media',
		summary:
			'Everywhere there is to go, as links in groups: two columns where it is wide, one where it is narrow. It is made for the menu of a `PlacePill`. Import it from `ky-components/media`.',
		components: ['PlaceMenu', 'PlaceMenuGroup', 'PlaceMenuItem'],
		examples: [{ file: 'Places', title: 'Places in groups', fill: true }]
	},
	{
		slug: 'place-pill',
		name: 'PlacePill',
		group: 'Media',
		summary:
			'The pill that names where the reader is, holds the tabs and search, and opens a menu. On a phone it is the tabs alone, or the place where there are none. Needs a `TooltipProvider`. Import it from `ky-components/media`.',
		components: ['PlacePill'],
		api: ['PillTab'],
		examples: [
			{
				file: 'Stepping',
				title: 'Tabs, a menu and stepping',
				note: 'On a touch screen, swipe the pill sideways for the next place.'
			},
			{ file: 'Alone', title: 'Without tabs' }
		]
	},
	{
		slug: 'tv-screen',
		name: 'TvScreen',
		group: 'Media',
		summary:
			'A screen for a TV, worked with the arrow keys: everything inside is larger, what has the focus is clearly marked, and Back leads to the bar. A `Shelf` and a `VirtualGrid` work in it. Import it from `ky-components/media`.',
		components: ['TvScreen'],
		examples: [
			{
				file: 'Library',
				title: '5,000 films',
				fill: true,
				page: true,
				note: 'Open the full page and use the arrow keys. Escape goes back to the tabs.'
			},
			{ file: 'Rows', title: 'Rows', fill: true, page: true },
			{
				file: 'Controls',
				title: 'Fields and sliders',
				fill: true,
				page: true,
				note: '`onback` is called for a Back with no bar to go to.'
			}
		]
	},
	{
		slug: 'tv-bar',
		name: 'TvBar',
		group: 'Media',
		summary:
			'The bar at the top of a `TvScreen`: the places, search and a menu of everything else. The arrows come up to the place that is open, and Back closes the menu. Import it from `ky-components/media`.',
		components: ['TvBar'],
		api: ['TvBarItem'],
		examples: [
			{
				file: 'Home',
				title: 'A home screen',
				fill: true,
				page: true,
				note: 'Open the full page: Up from a card goes to the bar, Down goes back to the card.'
			}
		]
	},
	{
		slug: 'image-viewer',
		name: 'ImageViewer',
		group: 'Media',
		summary:
			'A picture over the whole window, or several with previous and next. Pinch, wheel, double press or `+` zoom, a swipe changes picture, and Back closes it. Import it from `ky-components/media`.',
		components: ['ImageViewer'],
		api: ['ViewerImage', 'ViewerLabels'],
		examples: [
			{
				file: 'Open',
				title: 'Open',
				note: 'Shown open, as it looks once triggered.',
				open: true,
				openHeight: 'lg'
			},
			{ file: 'Gallery', title: 'From thumbnails' },
			{ file: 'One', title: 'A single picture' },
			{
				file: 'Actions',
				title: 'With actions',
				note: 'The viewer saves nothing itself: what can be done with a picture is the caller’s.'
			},
			{ file: 'Shapes', title: 'Tall, wide, tiny and white' },
			{ file: 'Loading', title: 'Loading and failing' },
			{ file: 'Nested', title: 'From a modal and a sheet' }
		]
	},
	{
		slug: 'alert',
		name: 'Alert',
		group: 'Feedback',
		summary:
			'A message that stays in the page, in info, success, warning and error tones, with an optional title and actions. For the passing result of an action, use a toast.',
		components: ['Alert'],
		examples: [
			{
				file: 'Tones',
				fill: true,
				title: 'Tones',
				note: 'Each tone has its own icon, whose name is read before the message.'
			},
			{
				file: 'Actions',
				fill: true,
				title: 'With actions',
				note: 'The actions wrap under the message when the row is too narrow.'
			},
			{
				file: 'Appearing',
				fill: true,
				title: 'Appearing',
				note: 'An error is announced at once when it appears. The other tones wait until the screen reader is idle; pass `role="alert"` to one that should not wait.'
			},
			{
				file: 'Message',
				fill: true,
				title: 'From a message',
				note: 'With `message` the alert needs no `{#if}` around it: while the message is empty or null nothing is drawn.'
			}
		]
	},
	{
		slug: 'empty-state',
		name: 'EmptyState',
		group: 'Feedback',
		summary:
			'A sentence, with an optional title, icon and actions, where a list or table has nothing to show. It has no padding at the sides, so it starts where the content around it does. The title is a heading: `as` picks its level without changing its size.',
		components: ['EmptyState'],
		examples: [
			{ file: 'SentenceOnly', fill: true, title: 'Sentence only' },
			{ file: 'WithTitle', fill: true, title: 'Title, sentence and action' },
			{ file: 'InPanel', fill: true, title: 'Inside a panel' },
			{
				file: 'WithIcon',
				fill: true,
				title: 'With an icon and two actions',
				note: 'The actions wrap when the row is too narrow.'
			}
		]
	},
	{
		slug: 'empty-results',
		name: 'EmptyResults',
		group: 'Feedback',
		summary:
			'An `EmptyState` for a search or a filter that found nothing: it names the search, says what narrows it and offers to clear either.',
		components: ['EmptyResults'],
		examples: [
			{
				file: 'Basic',
				fill: true,
				title: 'A search and a filter',
				note: 'Search for something that is not there, such as "granite" with the filter on.'
			},
			{
				file: 'Titles',
				fill: true,
				title: 'Without a query, and a long one',
				note: 'Without a query only the filters can be cleared. A long name wraps.'
			}
		]
	},
	{
		slug: 'load-state',
		name: 'LoadState',
		group: 'Feedback',
		summary:
			"Draws where a page's data stands: a placeholder while loading, the content when ready, and an `EmptyState` for failed, missing, forbidden, signed-out and limited. Give it `loaded`, what `load` returned, and `children` gets the data; or give it `state` for a host that does its own fetching, where `refreshing` keeps the old content on screen during a second load. Content fades in over the placeholder, its height going from the one to the other. Missing and forbidden are neutral, not errors.",
		components: ['LoadState'],
		examples: [
			{
				file: 'Loaded',
				fill: true,
				title: 'With load',
				note: "`children` is given the data, typed. `isEmpty` draws a sentence where there's nothing to list, and Try again calls `reload`."
			},
			{
				file: 'Fade',
				fill: true,
				title: 'The change from the placeholder',
				note: 'Read again and watch the height. Under reduced motion only the opacity changes.'
			},
			{ file: 'States', title: 'Every state' },
			{
				file: 'Overrides',
				fill: true,
				title: 'Own title and text',
				note: 'A page that only shows a message needs no content.'
			},
			{ file: 'TableLoading', title: 'A table placeholder' }
		]
	},
	{
		slug: 'spinner',
		name: 'Spinner',
		group: 'Feedback',
		summary: 'An indeterminate spinner that sizes itself to the text beside it.',
		components: ['Spinner'],
		examples: [{ file: 'Basic', title: 'Sizes and inside a button' }]
	},
	{
		slug: 'toaster',
		name: 'Toaster',
		group: 'Feedback',
		summary:
			'Short messages about the result of an action. Mount one `Toaster` near the root of the app and call `toast.success`, `toast.info` or `toast.error` from anywhere. A success or an info, for what is neither a success nor a failure, closes itself after five seconds, paused while the pointer or focus is on it. An error stays until it is dismissed. Toasts stay above a bar that sets `--bottom-bar-height` on the root element, as `SaveBar` does. On a phone they move to the top of the window while a sheet is open.',
		components: ['Toaster'],
		api: ['toast', 'ToastOptions'],
		examples: [
			{
				file: 'Basic',
				title: 'Success, info and error',
				note: 'The toasts appear at the foot of the window, not in this preview: in its right corner, or across it on a phone. Errors are announced as alerts, successes and infos as status messages.'
			},
			{
				file: 'Action',
				title: 'With an action',
				note: 'The action also dismisses the toast. It is gone when the toast is, so there has to be another way to do the same: here an item can be added again. The `Toaster` is the one of the example above.'
			}
		]
	},
	{
		slug: 'saved-mark',
		name: 'SavedMark',
		group: 'Feedback',
		summary:
			'A passing "Saved" beside a control that saves at once. It is a check and the word for two seconds, only the check on a phone, and a screen reader announces it.',
		components: ['SavedMark'],
		examples: [{ file: 'Toggle', title: 'Beside a checkbox', note: 'The save is simulated.' }]
	},
	{
		slug: 'load',
		name: 'load',
		group: 'Feedback',
		summary:
			"Reads an app's data and keeps where it stands: phase, data and failure, read again when an input changes, polled if asked, and aborted when the component goes. `LoadState` draws the phase.",
		components: [],
		api: ['load', 'classifyLoadError', 'Loaded', 'LoadOptions', 'LoadFailure'],
		examples: [
			{
				file: 'Server',
				fill: true,
				title: 'Against a fake server',
				note: 'A late answer to a dropped read is ignored. A failed poll keeps the data and marks it stale, and after a 429 no poll runs before the wait is over.'
			},
			{
				file: 'Kept',
				fill: true,
				title: 'Keeping data',
				note: '`keep` holds the rows while a new order is read, and `keepStale` says whose failure leaves them on screen. Polls every 3 seconds.'
			}
		]
	},
	{
		slug: 'skeleton',
		name: 'Skeleton',
		group: 'Feedback',
		summary: 'Placeholder bars for content that is loading, and `SkeletonRows` for a table.',
		components: ['Skeleton', 'SkeletonRows'],
		examples: [
			{
				file: 'Basic',
				title: 'Sizes and shapes',
				note: 'The bars are `surface-strong`. A theme in which that hardly shows sets `--ky-skeleton`.'
			},
			{
				file: 'Rows',
				fill: true,
				title: 'Rows in a table',
				note: 'The bars land in the columns of the model the table was given.'
			}
		]
	},
	{
		slug: 'cn',
		name: 'cn',
		group: 'Helpers',
		summary:
			'Joins class values and lets the later Tailwind utility win. Primitives use it for their `class` prop, and a host composing utilities onto one needs the same merge.',
		components: [],
		api: ['cn'],
		examples: [{ file: 'Merge', title: 'Merging utilities' }]
	},
	{
		slug: 'button-class',
		name: 'buttonClass',
		group: 'Helpers',
		summary:
			'The class string of a `Button`, for an element that has to render itself, such as a `<label>` around a file input or a link component of the app.',
		components: [],
		api: ['buttonClass'],
		examples: [
			{
				file: 'FilePicker',
				title: 'A file picker',
				note: "Hide the input with `sr-only`, not with `hidden`, which takes it from the keyboard. The second is held in focus by `data-show`, which is the site's own."
			},
			{ file: 'Links', title: 'On links' }
		]
	},
	{
		slug: 'icon-button-class',
		name: 'iconButtonClass',
		group: 'Helpers',
		summary:
			'The class string of an `IconButton`, for an element that has to render itself, such as a link.',
		components: [],
		api: ['iconButtonClass'],
		examples: [{ file: 'Basic', title: 'On links' }]
	},
	{
		slug: 'back-stack',
		name: 'backStack',
		group: 'Helpers',
		summary:
			"Makes the browser's or the phone's Back close the overlay on top instead of leaving the page. Sheets, the phone drawer and `CommandPalette` use it by themselves. A SvelteKit app gives `backStack.configure` Kit's own way of adding an entry, once.",
		components: [],
		api: ['backStack', 'BackStackOptions'],
		examples: [
			{ file: 'OwnOverlay', title: "An app's own overlay" },
			{
				file: 'SvelteKit',
				fill: true,
				title: 'In SvelteKit',
				note: "In the root layout. Without it Kit loses its place in the history, so the entry has to be made by Kit's own function."
			}
		]
	},
	{
		slug: 'restore-scroll',
		name: 'restoreScroll',
		group: 'Helpers',
		summary:
			"Puts a scroller back where it was, also when the page's content arrives after the page does. It scrolls `node` to `top` and, if that is out of reach, tries again as the content changes. It gives up when the reader takes over, after 10 seconds, or when called again for the same node. `scrollPlace` gives the position to save, which is the target while a restore has not got there. `AppShell` scrolls its `main`, so a SvelteKit app uses it there; the README has the code for the root layout.",
		components: [],
		api: ['restoreScroll', 'scrollPlace'],
		examples: [{ file: 'LateRows', title: 'Rows that arrive late' }]
	},
	{
		slug: 'motion',
		name: 'motion',
		group: 'Helpers',
		summary:
			"Durations and distances for Svelte's transitions, 0 for a reader who asked for less movement.",
		components: [],
		api: ['motion'],
		examples: [{ file: 'Transition', title: 'A transition that only fades under reduced motion' }]
	},
	{
		slug: 'theme',
		name: 'theme',
		group: 'Helpers',
		summary:
			"The colour-scheme holder and the inline script that applies the stored choice before first paint. The switch in this site's header uses both. An app without server rendering also needs the `color-scheme` rules in its `<head>`, which are in the README, or a dark page starts out white.",
		components: [],
		api: ['theme', 'themes', 'themeBootScript', 'THEME_STORAGE_KEY', 'Theme'],
		examples: [{ file: 'Basic', title: 'Reading and setting the scheme' }]
	},
	{
		slug: 'draft',
		name: 'createDraft',
		group: 'Helpers',
		summary:
			'Keeps a group of fields apart from what is saved and knows whether they differ. Its `dirty` is what a `SaveBar` shows.',
		components: [],
		api: ['createDraft', 'Draft'],
		examples: [
			{
				file: 'Basic',
				title: 'Changed, reset and saved',
				note: 'The save takes two seconds. What is typed meanwhile stays, and counts as a change.'
			}
		]
	},
	{
		slug: 'composer',
		name: 'Composer',
		group: 'Chat',
		summary:
			"The box a message is written in. It grows with its text, sends on Enter where there is a keyboard, and hands picked, pasted and dropped files to the host. It never clears the text. A drop on the box is the composer's and one anywhere over the chat is `FileDrop`'s, which goes around both. Import it from `ky-components/chat`.",
		components: ['Composer'],
		examples: [
			{
				file: 'Basic',
				title: 'Writing and sending',
				note: 'Enter sends and Shift+Enter starts a line. On a touch-only device Enter starts a line and the button sends.'
			},
			{
				file: 'Running',
				title: 'While something runs',
				note: 'Stop takes the place of Send. With `sendWhileRunning` both show and Enter sends, for a message that waits its turn or a command that can run meanwhile.'
			},
			{
				file: 'States',
				title: 'Empty, blocked, sending, disabled and failed',
				note: 'A blocked box still takes typing. A disabled one keeps its text to select and copy.'
			},
			{
				file: 'TooLong',
				title: 'A length limit',
				note: 'A count shows from nine tenths of `maxLength`. Above it Send is off and a red line says both numbers.'
			},
			{
				file: 'Places',
				title: "The host's own controls",
				note: '`above`, `before`, `after` and `end`. Stop here asks first.'
			},
			{
				file: 'Files',
				title: 'Attachments',
				note: 'Pick, paste or drop. `FileDrop` around the composer takes a drop anywhere in the preview.'
			},
			{
				file: 'Insert',
				title: 'Inserting text',
				note: '`insert()` puts words at the cursor and focuses the box.'
			},
			{
				file: 'Labelled',
				title: 'Several lines and a labelled button',
				note: '`rows`, `stacked`, `showLabels` and `sendLabel`.'
			}
		]
	},
	{
		slug: 'command-menu',
		name: 'CommandMenu',
		group: 'Chat',
		summary:
			"The list over the composer while its text starts with `/`. It goes in the composer's `menu` snippet; matching and running are the host's. Arrows move, Tab completes and Enter runs, all while the box keeps the focus. Escape or a press elsewhere closes it until the text has stopped starting with `/`, and Enter then does what it does in the composer. Import it from `ky-components/chat`.",
		components: ['CommandMenu'],
		api: ['CommandItem'],
		examples: [
			{
				file: 'Basic',
				title: 'Commands',
				note: "One takes an argument and one is off. Type something that isn't a command for the line."
			},
			{
				file: 'Loading',
				title: 'A first load',
				note: 'The commands arrive two seconds after the first `/`.'
			},
			{ file: 'Many', title: 'More than fit', note: 'The list scrolls to the highlighted row.' },
			{
				file: 'Low',
				title: 'At the bottom of the window',
				note: "The list takes the room over the box, above a phone's keyboard too.",
				page: true
			}
		]
	},
	{
		slug: 'attachment-strip',
		name: 'AttachmentStrip',
		group: 'Chat',
		summary:
			"The files that go with a message, as tiles in a row that scrolls sideways. Each can be uploading, failed or without a picture, and why one failed is said under the row. It goes in the composer's `above` snippet, or under a message being edited. Import it from `ky-components/chat`.",
		components: ['AttachmentStrip'],
		api: ['AttachmentItem'],
		examples: [
			{
				file: 'States',
				title: 'States',
				note: 'Pictures, one uploading and one failed, a document and a long name.'
			},
			{ file: 'Small', title: 'Small', note: '`size="sm"`, in a message being edited.' },
			{
				file: 'InComposer',
				title: 'In a composer',
				note: 'A pretended upload takes a second and a half, and Send waits for it.'
			}
		]
	},
	{
		slug: 'file-drop',
		name: 'FileDrop',
		group: 'Chat',
		summary:
			'Catches files dropped anywhere on what it wraps, and says so while they are dragged over it. Put it around a whole chat, the composer included. Import it from `ky-components/chat`.',
		components: ['FileDrop'],
		examples: [{ file: 'Basic', title: 'A place to drop files' }]
	},
	{
		slug: 'chat-list',
		name: 'ChatList',
		group: 'Chat',
		summary:
			"The chats to go back to: a way to start one, and rows in groups with the open one marked. Each row is a link with room for a picture, short facts and a button or menu of its own. Loading and empty are `LoadState`'s, put around a group. Import it from `ky-components/chat`.",
		components: ['ChatList', 'ChatGroup', 'ChatRow'],
		examples: [
			{
				file: 'Basic',
				title: 'A list of chats',
				note: 'A row’s button shows on hover, on focus and on the open chat, and always on touch.'
			},
			{
				file: 'Full',
				title: 'Groups, pictures, menus and search',
				note: "The search field and what it matches are the host's."
			},
			{
				file: 'Folded',
				title: 'Folded on a phone',
				page: true,
				fill: true,
				note: 'With `fold`, where the two parts are stacked the list is behind a button. Narrow the full page to see it.'
			},
			{ file: 'States', title: 'Loading, empty and failed' }
		]
	},
	{
		slug: 'service-url',
		name: 'serviceUrl',
		group: 'K/Y',
		summary:
			'Builds the link to a sibling service from the current page, as ServiceSwitcher does. Import it from `ky-components/ky`.',
		components: [],
		api: ['serviceUrl', 'Service', 'PageLocation'],
		examples: [
			{
				file: 'Urls',
				title: 'Links from different pages',
				note: 'A page without a service subdomain gets `null`.'
			}
		]
	},
	{
		slug: 'sign-in-url',
		name: 'signInUrl',
		group: 'K/Y',
		summary:
			"The addresses of K/Y's sign-in service: where to send someone to sign in and come back, and where a sign-out form posts. Import them from `ky-components/ky`.",
		components: [],
		api: ['signInUrl', 'signOutUrl', 'PageLocation'],
		examples: [
			{
				file: 'Addresses',
				fill: true,
				title: 'From different pages',
				note: 'Where no origin is given and none can be derived, both are `null`.'
			}
		]
	},
	{
		slug: 'message-list',
		name: 'MessageList',
		group: 'Chat',
		summary:
			'What scrolls in a chat. It stays at the end while the reader is there, and keeps their place when older messages come in, something above opens or the box changes size. Rows are its direct children, and those with an `id` can be gone to. A host that shows another chat wraps the list in `{#key chat.id}`, so that each has a place of its own. It has `toEnd()`, `toMessage(id)`, `position()` and `restore(position)`. Import it from `ky-components/chat`.',
		components: ['MessageList'],
		api: ['ChatPosition'],
		examples: [
			{
				file: 'Basic',
				title: 'Following a reply',
				fill: true,
				note: 'Sending calls `toEnd()`, which takes the reader to their own message from wherever they are.'
			},
			{ file: 'Older', title: 'Older messages', fill: true },
			{ file: 'Places', title: 'Keeping and going to a place', fill: true },
			{
				file: 'Page',
				title: 'A page that scrolls',
				fill: true,
				page: true,
				note: 'With `page` and `follow={false}` a question stays at the top while its answer arrives.'
			},
			{
				file: 'Long',
				title: 'A long chat',
				fill: true,
				page: true,
				note: '300 rows of mixed height with a reply arriving; add `?rows=3000` to the address of the full page for more.'
			},
			{
				file: 'Whole',
				title: 'A whole chat',
				fill: true,
				page: true,
				note: 'With `ChatList`, `Composer` and `FileDrop`. Each chat gets a list of its own, through `{#key}`.'
			}
		]
	},
	{
		slug: 'message',
		name: 'Message',
		group: 'Chat',
		summary:
			'One message of a chat, in four forms: plain, bubbles, rows and document. The text is whatever the host renders. `groupMessages` marks where each speaker’s run starts. Import it from `ky-components/chat`.',
		components: ['Message'],
		api: ['MessageForm'],
		apiFiles: ['chat/groupMessages.ts'],
		examples: [
			{ file: 'Plain', title: 'Plain', fill: true },
			{
				file: 'Bubbles',
				title: 'Bubbles',
				fill: true,
				note: 'Runs from one speaker are grouped with `groupMessages`.'
			},
			{ file: 'Pictures', title: 'Pictures in bubbles', fill: true },
			{ file: 'Rows', title: 'Rows', fill: true },
			{ file: 'Document', title: 'Document', fill: true },
			{
				file: 'DocumentHead',
				title: 'Document, with the actions on the name’s line',
				fill: true,
				note: '`actionsPlace="head"`. On the second message of a run, which has no such line, they stand beside the text.'
			},
			{
				file: 'States',
				title: 'States',
				fill: true,
				note: 'A reply arriving, a hidden message, one with an action, an empty reply and a failed one.'
			},
			{
				file: 'Folded',
				title: 'Folded',
				fill: true,
				note: 'With a `summary`, a message is one line until pressed.'
			},
			{ file: 'Editor', title: 'Editing in place', fill: true },
			{
				file: 'Long',
				title: 'Long names and words',
				fill: true,
				note: 'A long name, a word of 120 characters and a wide block of code, in every form.'
			}
		]
	},
	{
		slug: 'message-images',
		name: 'MessageImages',
		group: 'Chat',
		summary:
			'The pictures on a message. One is shown larger, several as squares, and a very tall one is cut with its top showing. With `fit="contain"` nothing is cut. Import it from `ky-components/chat`.',
		components: ['MessageImages'],
		api: ['MessageImage'],
		examples: [
			{
				file: 'Basic',
				title: 'One, several, tall and broken',
				fill: true,
				note: 'The first two open on a press; `ImageViewer` from `ky-components/media` can show them.'
			},
			{
				file: 'Contain',
				title: 'Each in its own shape',
				fill: true,
				note: '`fit="contain"`, for pictures that may not be cut.'
			}
		]
	},
	{
		slug: 'message-actions',
		name: 'MessageActions',
		group: 'Chat',
		summary:
			'The buttons on a message, with a menu for what doesn’t fit. With a mouse they show on hover and focus, and on a touch screen when the message is pressed. A keyboard always reaches them. Import it from `ky-components/chat`.',
		components: ['MessageActions'],
		examples: [
			{
				file: 'Basic',
				title: 'On both sides',
				fill: true,
				note: 'On a touch screen, press a message to show its buttons.'
			},
			{
				file: 'Always',
				title: 'Always shown',
				fill: true,
				note: 'For a reply with no text, which has nothing to hover or press.'
			}
		]
	},
	{
		slug: 'message-attempts',
		name: 'MessageAttempts',
		group: 'Chat',
		summary:
			'Back and forward between several answers to one message, and a way to ask for a new one. Import it from `ky-components/chat`.',
		components: ['MessageAttempts'],
		examples: [
			{ file: 'Basic', title: 'Three answers', fill: true },
			{
				file: 'New',
				title: 'A new one',
				fill: true,
				note: 'At the last answer, next asks for another and spins while it is made.'
			}
		]
	},
	{
		slug: 'tool-call',
		name: 'ToolCall',
		group: 'Chat',
		summary:
			'One line for something that was done, with its state, a name and a target, which opens to what it took and gave. `ToolRun` folds several into one line, and `ToolOutput` is a block of text that is long or cut short. Import it from `ky-components/chat`.',
		components: ['ToolCall', 'ToolRun', 'ToolOutput'],
		api: ['ToolState'],
		examples: [
			{ file: 'Basic', title: 'Running, done and failed', fill: true },
			{
				file: 'Sentence',
				title: 'Sentences',
				fill: true,
				note: 'With nothing to open, the line is no button and a link in it works.'
			},
			{ file: 'Run', title: 'Runs', fill: true },
			{
				file: 'Output',
				title: 'Output',
				fill: true,
				note: 'A box that scrolls takes the keyboard’s focus.'
			}
		]
	},
	{
		slug: 'thinking',
		name: 'Thinking',
		group: 'Chat',
		summary:
			'The line over a reply for what was thought before it, closed until pressed. Import it from `ky-components/chat`.',
		components: ['Thinking'],
		examples: [{ file: 'Basic', title: 'Running, then done', fill: true }]
	},
	{
		slug: 'chat-divider',
		name: 'ChatDivider',
		group: 'Chat',
		summary:
			'A rule with words in it between messages, such as a day. With children it opens to them. Import it from `ky-components/chat`.',
		components: ['ChatDivider'],
		examples: [{ file: 'Basic', title: 'A day, and one that opens', fill: true }]
	},
	{
		slug: 'chat-note',
		name: 'ChatNote',
		group: 'Chat',
		summary:
			'A small centred line for something said about the chat and by nobody in it. Import it from `ky-components/chat`.',
		components: ['ChatNote'],
		examples: [{ file: 'Basic', title: 'Plain, with an icon and busy', fill: true }]
	},
	{
		slug: 'question-answer',
		name: 'QuestionAnswer',
		group: 'Chat',
		summary:
			'A question as a heading with its answer under it, for a page of questions and answers. Import it from `ky-components/chat`.',
		components: ['QuestionAnswer'],
		examples: [
			{ file: 'Basic', title: 'Answered', fill: true },
			{ file: 'Running', title: 'Arriving', fill: true }
		]
	},
	{
		slug: 'types',
		name: 'Types',
		group: 'Helpers',
		summary:
			"Every type exported from the package for describing the data its components take. The order book's and the candles', `BookLevel`, `BookSide`, `Candle` and `CandleHistory`, are imported from `ky-components/market`, the media ones from `ky-components/media`, `BottomNavItem` and `SwipeAction` from `ky-components/mobile`, and `AttachmentItem` and `CommandItem` from `ky-components/chat`.",
		components: [],
		apiFiles: ['types.ts', 'chat/types.ts', 'market/types.ts', 'media/types.ts', 'mobile/types.ts'],
		examples: []
	}
];

export function docBySlug(slug: string): Doc | undefined {
	return docs.find((doc) => doc.slug === slug);
}
