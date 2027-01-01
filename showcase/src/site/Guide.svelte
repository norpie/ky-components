<script lang="ts">
	import CodeBlock from './CodeBlock.svelte';
	import Pairs from './Pairs.svelte';
	import Prose from './Prose.svelte';
	import lint from './snippets/eslint.js?highlight&raw';
	import page from './snippets/page.svelte?highlight&raw';

	const screens = [
		{
			term: 'A page of an app',
			text: '`Page`, then `PageHeader`, then the parts. [See one](/examples/page/InAppShell).'
		},
		{
			term: 'A list',
			text: '`<Page gap="tight">` with `PageHeader`, `Toolbar`, `Table` or `RowList`, and `Pager`. [See one](/examples/toolbar/Items).'
		},
		{
			term: 'A list and what is open',
			text: '`SplitView` from `ky-components/mobile`, which fills the main area. [See one](/examples/split-view/Screen).'
		},
		{
			term: 'One record',
			text: "`PageHeader` with the record's name as its title and its kind in the `Breadcrumb`, then `StatRow` or `DescriptionList`, then a `Section` for each part."
		},
		{
			term: 'Tabs',
			text: '`Tabs` for parts of one page, which switching does not leave. `LinkTabs` where each tab is a page with its own address, drawn by the layout above those pages.'
		},
		{
			term: 'Settings',
			text: '`SettingsLayout` in place of `Page`, with a `SettingsSection` for each group. [See one](/examples/settings-layout/General).'
		},
		{
			term: 'A form',
			text: '`<Page width="narrow">`, a `Field` around each control, and the buttons under the last one.'
		},
		{
			term: 'A bar of places',
			text: '`BottomNav` from `ky-components/mobile`, in the `bottom` snippet of `AppShell`. [See one](/examples/bottom-nav/InAppShell).'
		}
	];

	const headings = [
		{ term: 'Page title, 24 px', text: '`PageHeader`, or `SettingsLayout`. One on each page.' },
		{
			term: 'Section, 18 px',
			text: '`Section`, `SettingsSection`, `Modal` and `Sheet`. A dashboard with many small sections may use `size="sm"`.'
		},
		{ term: 'Object, 16 px', text: '`Panel` and `EmptyState`.' },
		{ term: 'Label, 14 px', text: '`Field` and `SettingRow`.' }
	];

	const states = [
		{
			term: 'Nothing exists yet',
			text: '"No shipments yet", and what makes the first one appear, or a button that makes it. `EmptyState`, or `emptyTitle` and `emptyText` on `LoadState`.'
		},
		{
			term: 'Nothing matches',
			text: 'What was searched for, with a way to clear it. `EmptyResults`.'
		},
		{
			term: 'It could not be read',
			text: 'What could not be loaded and a way to try again. `LoadState` draws this from what `load` caught.'
		},
		{
			term: 'It is out of date',
			text: 'The old content stays, with an `Alert` above it that says so.'
		}
	];

	const messages = [
		{
			term: 'A field is wrong',
			text: 'The `error` of its `Field` or `SettingRow`, never a toast.'
		},
		{ term: 'One setting was saved', text: '`SavedMark`, or `saved` on the `SettingRow`.' },
		{
			term: 'An action worked',
			text: '`toast.success`, unless the page already shows the result.'
		},
		{
			term: 'There was nothing to do',
			text: '`toast.info`, for what is neither a success nor a failure, such as "Nothing left to read".'
		},
		{
			term: 'An action failed',
			text: 'Beside what was pressed if that is still in view: `SaveBar`, `ConfirmDialog` and `createForm` keep the error. Otherwise `toast.error`, which stays until it is dismissed.'
		},
		{ term: 'Something holds for the page', text: '`Alert`, above what it is about.' },
		{
			term: 'Something will be lost',
			text: '`confirm()` or `ConfirmDialog`, which name what is deleted and what is kept. The button that opens it is `variant="danger"`.'
		},
		{
			term: 'A button waits for its dialog or its action',
			text: '`busy`, which ignores presses and keeps the focus. A `disabled` button loses it, and closing the dialog then leaves the focus on nothing.'
		}
	];

	const layers = [
		{ term: 'Actions on one thing', text: '`Menu`.' },
		{ term: 'A choice', text: '`Select`, or `Combobox` where the list is long enough to search.' },
		{ term: 'Details or a few fields', text: '`Popover`.' },
		{ term: 'A short task', text: '`Modal`, with its buttons in `footer`.' },
		{ term: 'A long task', text: 'A page of its own, which has an address and survives a reload.' }
	];

	const media = [
		{
			term: 'A page to browse',
			text: 'A `Shelf` of `MediaCard`s for each group, whose heading leads to all of it. [See one](/examples/shelf/Page).'
		},
		{
			term: 'Everything of one kind',
			text: '`VirtualGrid`, which draws only what is near the view, with a `JumpBar` where the order is by letter or year. [See one](/examples/virtual-grid/Page).'
		},
		{
			term: 'A picture over the whole window',
			text: '`ImageViewer`, opened from a thumbnail: one picture or several, with zoom. [See one](/components/image-viewer).'
		},
		{
			term: 'A player',
			text: '`SeekBar`, `SkipButton` and `VolumeControl`, with `ChapterList`, `QueueRow`s or `SyncedLyrics` beside them. On a video or a picture they take `tone="overlay"`.'
		},
		{
			term: 'Moving around',
			text: '`PillDock` at the bottom, with `PlacePill` for where you are and `PlayerPill` for what plays, in an app that has no sidebar. [See one](/examples/pill-dock/Whole).'
		},
		{
			term: 'On a television',
			text: '`TvScreen` with a `TvBar`, around the same parts. It enlarges them and moves the focus by the arrow keys. [See one](/examples/tv-screen/Library).'
		}
	];

	const chat = [
		{
			term: 'A chat',
			text: '`MessageList` with a `Message` for each row, and the `Composer` under it, outside what scrolls. `FileDrop` goes around both. [See one](/examples/message-list/Whole).'
		},
		{
			term: 'How a message looks',
			text: '`form`: `plain` for a person and an assistant, `bubbles` for people among each other, `rows` for a busy room, `document` for long reading. One form for the whole chat.'
		},
		{
			term: 'What an assistant did',
			text: 'A `ToolCall` for one step, and a `ToolRun` around several. Open only what the reader has to see.'
		},
		{
			term: 'A reply that arrives',
			text: '`streaming` on its `Message`. Set `announcement` on the list when it begins and when it is done, since the list itself is silent.'
		},
		{
			term: 'A reply that failed',
			text: 'The `notice` of its `Message`, with a way to try again. What was already written stays.'
		},
		{
			term: 'Questions and answers on a page',
			text: '`QuestionAnswer` in a `MessageList`, with `page` in an app whose window scrolls. [See one](/examples/message-list/Page).'
		},
		{
			term: 'Coming back to a chat',
			text: "Save the list's `position()` and give it to `restore()`. In `AppShell` the list fills the main area and scrolls by itself, so the README's `restoreScroll` has nothing to do there."
		},
		{
			term: 'Several chats',
			text: '`ChatList` beside the open one, which folds on a phone. [See one](/examples/chat-list/Folded).'
		}
	];

	const rules = [
		{
			term: '`ky/classes`',
			text: "Old token names, Tailwind's own colours, colours and text sizes in brackets, `dark:`, and `text-ink-faint` on text that isn't disabled."
		},
		{
			term: '`ky/components`',
			text: 'Form controls, tables, dialogs, page titles, sized headings and page wrappers written by hand. A `<button>` is reported only when it draws a fill, a border or a fixed size; a row or a card that can be pressed is yours to draw.'
		},
		{ term: '`ky/browser-dialogs`', text: "The browser's `alert()`, `confirm()` and `prompt()`." },
		{
			term: '`ky/imports`',
			text: 'Names that moved to a module, and `svelte-sonner` in place of `toast`.'
		}
	];

	const heading = 'mt-10 text-2xl font-semibold text-ink';
	const text = 'mt-2 text-sm text-ink-muted';
</script>

<h1 class="text-4xl font-semibold text-ink">Composing pages</h1>
<p class="mt-2 text-base text-ink-muted">
	Which parts a page is made of, and in what order, so that the pages of every app are built alike.
</p>

<h2 id="screens" class={heading}>Screens</h2>
<p class={text}>
	<Prose
		text="An app has one `AppShell` in its root layout. Its main area scrolls, not the window, so SvelteKit needs the README's few lines to keep the scroll position. `Page` brings the padding, the width and the space between its parts, so a part needs no margin."
	/>
</p>
<Pairs items={screens} />
<CodeBlock {...page} class="mt-4 rounded-panel border border-line bg-chrome" />

<h2 id="headings" class={heading}>Headings</h2>
<p class={text}>
	The parts draw their own headings at four sizes. <Prose
		text="`as` sets a heading's level where the order needs it, and leaves its size alone."
	/>
</p>
<Pairs items={headings} />

<h2 id="boxes" class={heading}>Sections and boxes</h2>
<p class={text}>
	<Prose
		text="Most of a page is `Section`s, which have space around them and no box. `Panel` is for one object with a status or buttons of its own, such as a connection. A list needs no panel: its rows have lines between them, and `bleed` on a `Table` lines the text up with the page. Where a box stands for a thing with a page of its own, `href` makes the whole panel its link, and `target` opens it in a new tab, as on a `RowItem`. Floating layers have the only shadow."
	/>
</p>

<h2 id="data" class={heading}>Loading, empty and failed</h2>
<p class={text}>
	<Prose
		text="Read the data with `load` and draw it with `LoadState`. Keep `PageHeader` outside, so that the title is there from the start."
	/>
</p>
<Pairs items={states} />

<h2 id="messages" class={heading}>Telling what happened</h2>
<Pairs items={messages} />

<h2 id="layers" class={heading}>Menus and dialogs</h2>
<p class={text}>
	On a phone or a touch screen most of these open as a sheet by themselves. A confirmation stays in
	the middle of the window.
</p>
<Pairs items={layers} />

<h2 id="settings" class={heading}>Settings</h2>
<ul class="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-ink-muted">
	<li>
		<Prose
			text="A `Switch` or a choice saves as it is changed, and `saved` on its `SettingRow` says so."
		/>
	</li>
	<li>
		<Prose
			text="Fields that belong together are saved together: `createDraft` knows whether they changed, and `SaveBar` appears when they have. It goes last in the column."
		/>
	</li>
	<li>Warn before leaving with unsaved changes. The app does this, in its router.</li>
	<li>
		<Prose
			text="Put a dialog beside a `SettingRow`, not in it: the row names the controls inside it."
		/>
	</li>
	<li>
		<Prose
			text="Deleting goes last, as a row with a sentence about what is lost and a `danger` button. Signing out isn't deleting, and has no red."
		/>
	</li>
</ul>

<h2 id="phones" class={heading}>On a phone</h2>
<ul class="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-ink-muted">
	<li>
		<Prose
			text="The library's controls grow to 44 px under a finger. Give your own `touch:min-h-touch`."
		/>
	</li>
	<li>
		<Prose
			text="A `Table` with `phone` set to `rows` is a list of two-line rows, for which each cell says its place. Leave the least needed columns out."
		/>
	</li>
	<li>
		<Prose
			text="`Toolbar` moves its filters into a sheet and draws them only while it is open, so bind their values."
		/>
	</li>
	<li>
		<Prose
			text="`BottomNav` keeps two to five places at the bottom, within reach of a thumb. It is not drawn from `md` up, where the sidebar shows them all."
		/>
	</li>
	<li>
		<Prose
			text="`SplitView` shows one of the list and the detail at a time, with a way back that the phone's Back also takes. Don't add one of your own."
		/>
	</li>
	<li>Look at 390 px in both colour schemes, and with the keyboard open in a form.</li>
</ul>

<h2 id="media" class={heading}>Films, series and music</h2>
<p class={text}>
	<Prose
		text="These parts are in `ky-components/media`. They take values and callbacks and play nothing themselves, and their times are in seconds."
	/>
</p>
<Pairs items={media} />

<h2 id="chat" class={heading}>Chats</h2>
<p class={text}>
	<Prose
		text="These parts are in `ky-components/chat`. They only draw: the app fetches the messages, and renders their text itself."
	/>
</p>
<Pairs items={chat} />

<h2 id="lint" class={heading}>Lint rules</h2>
<p class={text}>
	<Prose
		text="The package has rules for ESLint that find what a page draws by hand where the library has a part for it. They need `eslint-plugin-svelte`, and are warnings."
	/>
</p>
<CodeBlock {...lint} class="mt-3 rounded-panel border border-line bg-chrome" />
<Pairs items={rules} />
<p class={text}>
	<Prose
		text="A class built from pieces at run time isn't seen. Where a rule is wrong about a line, turn it off there with a comment that says why."
	/>
</p>
