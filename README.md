# ky-components

K/Y Group's Svelte component library: buttons, forms, menus, dialogs, tables and page frames,
the design tokens they are drawn with, and light and dark colour schemes. It is written for
Svelte 5 and Tailwind CSS 4, with [bits-ui](https://bits-ui.com) for behaviour. It doesn't need
SvelteKit.

It is made for K/Y Group's own applications, and changes when they need it to. Before 1.0 a
minor version can break an API.

## Install

Releases are git tags that include the built files; the package isn't on npm. In `package.json`:

```json
"dependencies": {
	"bits-ui": "^2.24.1",
	"ky-components": "git+https://github.com/norpie/ky-components.git#v0.3.2"
}
```

Then run `npm install` or `pnpm install`. Nothing is built on install. `svelte`, `tailwindcss` and
`bits-ui` are peer dependencies, so the app and the library share one copy of each. List
`bits-ui` in your own `package.json` even if you never import from it: SvelteKit's dev server compiles
Svelte files only in the packages an app lists, and answers 500 without it. With TypeScript, keep `skipLibCheck` on, as
the Svelte templates do: bits-ui's type files don't pass without it.

Import the stylesheet after Tailwind:

```css
/* app.css */
@import 'tailwindcss';
@import 'ky-components/styles.css';
```

and put the tooltip provider above anything that renders an `IconButton`:

```svelte
<script>
	import { TooltipProvider } from 'ky-components';

	let { children } = $props();
</script>

<TooltipProvider>
	{@render children()}
</TooltipProvider>
```

Without the stylesheet the components have no styles: it defines the colours, type sizes, fonts
and radii their classes use, and tells Tailwind to look for those classes inside the package. It
also clears Tailwind's default colours, fonts, text sizes, radii and shadows, so
`bg-slate-800` doesn't exist in an app that imports it.

### In a Nix build

`fetchPnpmDeps` needs nothing special. With `importNpmLock`, npm has written the package's address
into the lock file as `git+ssh`, which a build without a key can't fetch. Give it the public one;
the commit still comes from the lock file:

```nix
importNpmLock {
  npmRoot = ./.;
  fetcherOpts."node_modules/ky-components" = {
    url = "https://github.com/norpie/ky-components.git";
    allRefs = true;
  };
}
```

and set `install-links=true` in the app's `.npmrc`, so that npm copies the package instead of linking
to the store, where it wouldn't find its peers.

## What is in it

| Import                 |                                                                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ky-components`        | The components, `cn`, `toast`, the colour scheme (`theme`) and their types                                                                           |
| `ky-components/market` | `PriceChart`, `DepthChart`, `PriceLine`, `OrderBook`, their types, and `decimals`, `priceTicks`, `closes` and helpers for candle history             |
| `ky-components/charts` | `TimeChart`, `LineChart`, `Columns`, `Donut`, `Trend`, `ChartTip` and helpers for axes                                                               |
| `ky-components/media`  | `MediaCard`, `Shelf`, `VirtualGrid`, `SeekBar`, `PlacePill`, `PlayerPill`, `TvScreen`, `ImageViewer` and the other parts for films, series and music |
| `ky-components/chat`   | `MessageList`, `Message`, `ToolCall`, `QuestionAnswer`, `Composer`, `CommandMenu`, `ChatList` and the other parts of a chat. Views only: no requests |
| `ky-components/mobile` | `BottomNav`, `SplitView`, `PullToRefresh`, `SwipeRow` and `longPress`, for a phone                                                                   |
| `ky-components/ky`     | `Logo`, `KySpinner`, `services`, `serviceUrl`, `signInUrl`, `signOutUrl`, `ServiceSwitcher`                                                          |

`OrderBook`, `ServiceSwitcher` and `serviceUrl` can still be imported from `ky-components`; that is
deprecated.

`Logo` draws K/Y's mark in the text's colour; give it a height, as in `<Logo class="h-5" />`. The
favicon goes in a layout's head:

```svelte
<script>
	import favicon from 'ky-components/ky/favicon.svg';
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
```

`ky-components/eslint.js` has ESLint rules that warn where a page draws by hand what the library has a
part or a token for. They go after `eslint-plugin-svelte`'s config:

```js
import ky from 'ky-components/eslint.js';

export default defineConfig(svelte.configs.recommended, ky.configs.recommended);
```

The showcase has a guide to composing pages, and a page for every export, with live examples, their source and a table of props.
Run it from a checkout:

```sh
npm ci
npm run dev       # http://127.0.0.1:5175/
```

The components draw their own icons with
[phosphor-svelte](https://github.com/haruaki07/phosphor-svelte), which comes with the package. One
that shows an icon of yours takes any component that accepts `size` and `weight`, as those do. Import
them one by one (`phosphor-svelte/lib/PlusIcon`), so that the build takes only the ones you use.

## `AppShell` in SvelteKit

`AppShell` scrolls its `main`, not the window, so SvelteKit neither starts a new page at its top nor
returns to the old place on Back. The root layout has to do both. `restoreScroll` does the
scrolling: a page that fetches its rows after mounting is still too short when Kit restores it, and a
plain `scrollTo` would stop at the bottom of what is there. `scrollPlace` is what to save: leaving
while a restore is still waiting would otherwise save that short position. Each call ends a restore
still waiting for the page before, so a navigation within a page makes one too, which moves nothing.

```svelte
<script>
	import { afterNavigate } from '$app/navigation';
	import { restoreScroll, scrollPlace } from 'ky-components';

	const scroller = () => document.getElementById('main');

	export const snapshot = {
		capture: () => scrollPlace(scroller()),
		restore: (top) => restoreScroll(scroller(), top)
	};

	afterNavigate(({ from, to, type }) => {
		if (type === 'enter' || type === 'popstate') return;
		const main = scroller();
		const samePage = from?.url.pathname === to?.url.pathname;
		restoreScroll(main, samePage ? (main?.scrollTop ?? 0) : 0);
	});
</script>
```

## On a phone

On a narrow window or a touch screen, `Menu`, `Select`, `Combobox`, `Popover` and `Modal` open as a sheet
from the bottom edge. Pass `sheet={false}` to keep one as it is on a desktop. Back closes them,
the sidebar's drawer and `CommandPalette`, which `history={false}` turns off. Pass that too where `open`
follows an entry you added to the history yourself, as with SvelteKit's shallow routing.

SvelteKit keeps its own record of the browser's history, so give the library Kit's way of adding an entry,
once, in the root layout:

```svelte
<script>
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { backStack } from 'ky-components';

	onMount(() =>
		backStack.configure({
			push: (state) => goto('', { shallow: true, state: { ...page.state, ...state } })
		})
	);
</script>
```

SvelteKit 2 has `pushState('', { ...page.state, ...state })` for it, from `$app/navigation`.

For `confirm()`, mount one `<ConfirmHost />` in the root layout, next to the `Toaster`.

A bar of your own at the window's bottom edge sets its height, safe area included, as
`--bottom-bar-height` on the root element, and removes it when it goes. Toasts and `AppShell`'s content keep
clear of it. `SaveBar` and `BottomNav` do this by themselves. The safe areas are zero unless the page's viewport tag has
`viewport-fit=cover`.

## Themes

`styles.css` is the library in K/Y's own theme. To use another, import the parts instead. The
package has one more, `neutral`, which is grey and uses the system's typeface:

```css
@import 'tailwindcss';
@import 'ky-components/tokens.css';
@import 'ky-components/base.css';
@import 'ky-components/themes/neutral.css';
```

For your own theme, leave out the last import and set the values yourself:

```css
:root {
	--ky-canvas: light-dark(#fffdf9, #15110e);
	--ky-accent: light-dark(#a4511a, #e08a45);
	/* and the rest */
}
```

`tokens.css` names every value and says what it is for. Those it reads without a fallback have to be
set: `--ky-canvas`, `--ky-chrome`, `--ky-surface-raised`, `--ky-surface-strong`,
`--ky-surface-selected`, `--ky-ink`, `--ky-ink-muted`, `--ky-ink-faint`, `--ky-line`,
`--ky-line-strong`, `--ky-accent`, `--ky-green`, `--ky-red`, `--ky-amber`, `--ky-green-fill` and
`--ky-red-fill`. The others are derived from these or have a default, fonts, spacing and corner
radii included. Text on the accent is white unless you set `--ky-on-accent`.
[`neutral.css`](src/lib/themes/neutral.css) is a complete example. The values are plain custom
properties, so they can also be changed on the root element at runtime.

`base.css` has the rules for the whole page. A host may leave it out, but then needs its own
`color-scheme`, which `light-dark()` reads, its own `data-theme` rules if it uses the theme switch and its
own handling of reduced motion. The components keep the browser's focus ring, so a host that wants the
theme's draws it itself.

### Light and dark

Each colour can have a light and a dark value, and follows the system's setting until the user chooses.
`theme.current` reads the choice, and `theme.set('dark')` applies and stores it.

A stored choice has to be applied before the first paint, or the page flashes in the other scheme.
`themeBootScript` is the script for that, as a string to put in an inline `<script>` in the page's
`<head>`. In SvelteKit, `transformPageChunk` in `hooks.server.ts` can do it.

In an app without server rendering the stylesheet can arrive with the scripts, and a dark page is white
until then. Put the rules for `color-scheme` in the page's `<head>` as well:

```html
<style>
	:root {
		color-scheme: light dark;
	}
	:root[data-theme='light'] {
		color-scheme: light;
	}
	:root[data-theme='dark'] {
		color-scheme: dark;
	}
</style>
```

## Working on it

```sh
npm run check     # svelte-check, and that every export has a showcase page
npm run lint      # prettier and eslint
npm run build     # the package into dist/, then the showcase
npm run format
```

To try a change in an app before it is released, build it into the app's installed copy, and put the
released one back afterwards:

```sh
scripts/try ../some-app
scripts/try --undo ../some-app
```

The app's `package.json` and lock file stay as they are. Restart its dev server after each.

To release, raise `version` in `package.json`, commit, and run `scripts/release` on `main`. It builds
the package, commits the result beside `main` and tags that commit; its parent is the source it was
built from. Pushing the tag is a separate step, which it prints.

[AGENTS.md](AGENTS.md) has the conventions the components follow.

## Licence

This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0. If a copy of
the MPL was not distributed with this file, You can obtain one at https://mozilla.org/MPL/2.0/.

The text is in [LICENSE](LICENSE). It doesn't cover K/Y Group's logo, wordmark and other brand
assets, which are in `src/lib/ky/brand/`, `dist/ky/brand/` in the package, under their own terms in
the `LICENSE` file there. The package therefore holds files that the MPL doesn't cover; an app that
isn't K/Y Group's leaves them out.

The K/Y theme's interface font, KY Sans, is in `src/lib/fonts/`, `dist/fonts/` in the package. It is
based on Gidole and is under the SIL Open Font License 1.1, in the `OFL.txt` beside it.
