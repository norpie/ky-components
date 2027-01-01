# ky-components: working notes for agents

K/Y Group's Svelte component library, for any project that wants it. Svelte 5 runes,
Tailwind CSS 4, bits-ui, packaged by `@sveltejs/package`. What the code will not tell you is
below. [README.md](README.md) covers what the package is, how an app installs it, and how to
try and release a change.

What only applies on the maintainers' machines (the applications that use the library and how
to check them, the running showcase, how branches land) is not in this repository: read
`LOCAL.md` in the project's notes folder, where there is one.

## Commands

The dev shell is `flake.nix` (Node 24, resvg), loaded by direnv through `.envrc`; outside direnv,
prefix commands with `nix develop -c`. Run them from the repository root.

| What                                                    | Command                             |
| ------------------------------------------------------- | ----------------------------------- |
| Install dependencies                                    | `npm ci`                            |
| Type check (once, when the branch is done)              | `npm run check`                     |
| Lint (once, when the branch is done)                    | `npm run lint`                      |
| Build (once, when the branch is done)                   | `npm run build`                     |
| Format                                                  | `npm run format`                    |
| Showcase site on 127.0.0.1:5175                         | `npm run dev`                       |
| Run the checks a branch's committed changes need        | `scripts/check`                     |
| Try the working tree's build in an app, and take it out | `scripts/try [--undo] <app folder>` |
| Regenerate the logo and app icons from built SVGs       | `scripts/brand <folder>`            |
| Build and tag a release, without pushing it             | `scripts/release`                   |

There is no test suite; check, lint and build are the gate. They pass clean; any error or
warning is real. `check` ends with `showcase/check-docs.js`, which fails when an export has no
showcase page, and `build` builds the showcase after `dist/`.

They are for changes to `src/`, `showcase/`, `package.json`, `package-lock.json`, `flake.nix`,
`flake.lock` and the tool configs (`svelte.config.js`, `tsconfig.json`, `eslint.config.js`,
`prettier.config.js`). A change that touches none of these skips them, except that
`npm run lint` also runs Prettier over Markdown. `scripts/check` picks them by the files changed,
and installs the packages when they are missing or older than the lock file.

A worktree has no `node_modules`; run `npm ci` in it. Don't share one `node_modules` or `dist/`
between checkouts.

## The showcase

`showcase/` is a Vite + Svelte site documenting the package (`npm run dev`, port 5175). It is not
SvelteKit: a `kit` block in `svelte.config.js` would be read by svelte-package too, and the site's
routing is a sidebar of pages, which `showcase/src/router.svelte.ts` does in fifty lines.
`ky-components` and its modules are aliased to `src/lib` in its Vite config and in
`tsconfig.json`'s `paths`, so examples import them the way a host does while rendering the source
live. A new export needs a page in `showcase/src/docs.ts` or `npm run check` fails; props tables
and the tokens page are parsed from the source by `showcase/plugins.js`, so they need no upkeep.
The site's own markup follows the same rules as the components below.

`/guide` (`showcase/src/site/Guide.svelte`) says which parts a page of an app is made of. Change it with a
part that changes how pages are put together, and with `src/lib/eslint.js`, the lint rules that the package
gives its applications. Those run in the application's Node, so the file imports nothing.

## Modules

The core is `src/lib/index.ts`. A module is a folder in `src/lib/` with its own `index.ts`,
imported as `ky-components/<folder>`: `charts` for figures over time or by category, `market` for
trading, `media` for films, series and music, `mobile` for touch (`BottomNav`, `SplitView`,
`PullToRefresh`, `SwipeRow`, `longPress`), `chat` for a conversation (views only: text is always a
snippet of the host's), `ky` for K/Y's own services. To add one, make the folder and add its entry to
`exports` in `package.json`; the showcase, the type check's paths and `check-docs.js` find it by its
`index.ts`.

Something belongs in a module when only some applications need it, above all when it brings a
dependency. `OrderBook`, `ServiceSwitcher` and `serviceUrl` are still exported from the core,
marked deprecated, until the applications import them from their modules.

## Releases

A release is a tag whose commit holds only the package: `dist/`, `README.md`, `LICENSE`, and
`package.json` without `scripts` and `devDependencies`. `dist/` is never committed on `main`.

- **The released `package.json` has no scripts.** npm installs a git dependency's dev dependencies
  and runs its `prepare`, `build` or `install` scripts when it names one, and pnpm refuses such a
  package unless the app allows it to build.
- **`svelte` and `bits-ui` are peer dependencies.** Both hold context keys and module state, so a
  second copy breaks components at run time and gives TypeScript two unrelated `Snippet` types.
  Declare a new dependency as a peer when it has either.
- **`scripts/try` moves the released copy aside instead of writing into it**, since pnpm's files
  are hard links into a store that every project shares.

## The palette is written once, and there is no `dark:` variant

The CSS is in four parts, and `src/lib/styles.css` imports them for a K/Y application:

- `tokens.css` declares every token the components use, clears Tailwind's scales and derives the
  colours that follow from others. It reads the values from `--ky-*` properties. A token read
  without a fallback is one every theme must set.
- `themes/ky.css` and `themes/neutral.css` set the `--ky-*` values, fonts and spacing included.
  Both set the same names, which `npm run check` verifies.
- `base.css` has the rules for the whole page, which a host may leave out.
- `styles.css` itself holds only the deprecated names.

A theme writes each colour with `light-dark()`, so `--color-chrome` holds both values and
`bg-chrome` is correct in either scheme. `base.css` puts `color-scheme: light dark` on `:root`; a
stored choice narrows it to one value through `data-theme`, which is `theme.svelte.ts`'s half of
the same mechanism.

`tokens.css` uses `@theme static`, not `inline`: consumers set `--color-line` on an element to
recolour what is inside it, and build variable names at runtime that Tailwind can't see.

A component never names `purple` or `white`: it is `text-on-accent` on `bg-accent`, since the
neutral theme's accent is light in the dark scheme. Look at a changed component in both themes;
the menu in the showcase's top bar switches between them.

Do not add a `dark:` utility. A colour that is theme-aware in one place and blind in another
is how the stylesheet this replaced ended up maintaining two copies of the dark palette, and
they had already drifted. If something needs a dark value, it needs a token.

**Every default Tailwind scale is cleared** — colours, fonts, text sizes, radii, shadows.
`bg-slate-800` does not exist, deliberately: the audit that produced this system found raw
hexes bypassing the tokens, and an available default palette is the same hole with a nicer
spelling. Add a token instead: in `tokens.css`, and its values in both files in `themes/`.

**Surfaces have an order.** The page is `canvas`; `chrome` (code, read-only fields)
is one step from it; `AppShell`'s sidebar and top bar stay on `canvas` and are set apart by lines; previews and floating layers are `surface-raised` and controls you fill in
are `field`, the same colour unless a theme sets it apart, both with a 1px `line` border. A panel
has that border and no fill: in dark, `surface-raised` controls would disappear on one filled with
their own colour. In light, canvas and raised are both white, so the border is what separates a
layer; in dark each is a step lighter. `shadow-panel` is for floating layers only (menus,
popovers, modals, tooltips), not for a panel in the page. Radius goes by role the same way:
`rounded-control` (6px) on anything you press or type in, `rounded-panel` (8px) on panels and
floating layers, `rounded-full` on pills. `surface`, `rounded-soft` and the
`purple` names are deprecated aliases kept for one release because the consumers use them.

A button without a colour of its own is `surface-hover` under the pointer and `surface-active`
while pressed; a disabled fill is `disabled` under `ink-faint`, never opacity.

**Headings have four sizes.** A page title is 24px (`text-2xl`), a section's 18px (`text-lg`),
an object's or panel's 16px (`text-base`) and a label 14px (`text-sm`), all semibold but the
label. A dense dashboard may set its section titles in `sm`.

**Each colour has one role.** The accent (`accent`, `accent-soft`), purple in the K/Y theme, is for
primary actions and selection only: the primary Button, the active tab, a highlighted menu item.
Selection drawn as text or an icon uses `accent-ink`, which the dark scheme makes lighter: dark
purple read at 3.81:1 as text. The focus ring is `focus`; links and TextAction's accent use `link`.
Buy and Sell buttons are `green-fill` and `red-fill` and a warning button `amber-fill`, all under
`on-fill`. A button that deletes is outlined in `red` (`variant="danger"`); only the one that
confirms it is filled, `danger` under `on-danger` (`danger-solid`). `green` and `red` are the text
colours, which in the dark scheme are too light to carry white. `green-dot`, `red-dot` and `amber-dot` are for a
small status dot beside a label, never for text. Every text pairing is at 4.5:1 or
more on the surfaces it sits on, in both schemes; `ink-faint` is the deliberate exception, for
disabled text only.

**Monospace is for figures and code.** Table numeric cells, OrderBook levels, RecordList entries
marked `numeric` and code use `font-mono`; inputs, labels, hints and captions are sans, with
`tabular-nums` where digits should line up.

## The `@source` glob is required

Tailwind's automatic source detection skips `node_modules`, so a host that imported only its
own sources would generate none of the utilities used inside these components and the package
would ship class names matching no rule. `tokens.css` declares `@source './**/*.{svelte,js}'`
against its own directory, which is `dist/` once packaged.

The glob form is deliberate. A bare directory is filtered by the same content heuristics that
excluded `node_modules` in the first place.

## Spacing comes from the scale

`--spacing` is `0.275rem` (4.4px) in the K/Y theme, not Tailwind's 4px: one change made the whole design 10%
bigger in its own numbers rather than through a root font-size, and the type scale moved with
it. Fractional multipliers are real utilities, so `p-4.5` is 19.8px and `gap-1.25` is 5.5px.
There is no whole-pixel grid; values land on fractions of a pixel.

Odd steps such as `gap-1.25` and `pt-1.75` are still here because dense trading chrome wants
them. The rule is **reach for the scale, not for `p-[13px]`**, so a value is a multiplier of
`--spacing` and changing `--spacing` still moves everything at once. The exception is
`--spacing-touch` (`min-h-touch`), a fixed 44px for the `touch` variant, since a finger doesn't
shrink with a theme.

## Component rules

- **No layout in a primitive.** No width, no margin. Button carried `margin-top: 14px` and
  `width: 100%`, which is why two call sites existed only to undo them. The caller says
  `class="mt-4 w-full"`.
- **`class` always wins**, via `cn()` — `clsx` then `tailwind-merge`. Attribute order does
  not decide a conflict between two Tailwind utilities; stylesheet order does, so a caller
  passing `p-2` to a primitive whose base is `p-4` needs the merge to get it. `cn` is
  exported for the same reason: a consumer composing utilities onto a primitive needs the
  merge the primitive used.
- **Behaviour comes from bits-ui**, not from hand-rolled state. Tabs, SegmentedControl,
  Modal and Meter are wrappers. Roles, `aria-controls` pairing, arrow-key movement, focus
  return and outside-click all come free, and every one of them was missing from the
  hand-rolled versions.
- **Alignment is a prop, not a position.** `Th`/`Td` take `align` and `numeric`. The
  stylesheet used to right-align every third column of every table by index, which
  right-aligned "Asset / market" on the activity screen.
- **A flex or grid item that holds text needs `min-w-0`.** Its default `min-width: auto`
  refuses to size below min-content, so a `whitespace-nowrap` label makes the item overhang
  its container and the `text-ellipsis` beside it never fires. Every rail button in
  one application used to end 13px past the rail's right border for exactly this reason, painting
  its active background over the page.
- **A bits-ui provider that pairs with a consumer in here gets a wrapper in here.**
  `TooltipProvider` exists because `IconButton` renders a `Tooltip.Root`: if the host mounts
  bits-ui's provider from its own copy of bits-ui, the context keys differ and rendering
  fails with "Context Tooltip.Provider not found". Exporting the provider makes the pair one
  module by construction rather than by the host's resolution happening to dedupe.
- **Icons are Phosphor light**, imported one by one (`phosphor-svelte/lib/CheckIcon`), never from
  the package's root. The tick of a checkbox is bold, since light vanishes at that size.
- **The focus ring is drawn once**, in `base.css`. A component draws its own only where that
  colour could vanish, as on a picture. Don't put `transition-colors` on something that takes
  focus: it includes `outline-color`, and the ring fades in.
- **Reduced motion** is `base.css`'s too: only colours and opacity still transition. An animation
  that only fades stays with `data-reduced-motion="keep"`.

## Overlays

- **One component, two forms.** `createOverlay` decides on opening whether an overlay is a sheet, and
  keeps that until it has closed. The sheet is bits-ui's `ContentStatic` inside `SheetFrame`, the floating
  form its `Content`. What the two share, such as the rows, is a snippet drawn in either.
- **Rows in a sheet** get their size from `in-data-sheet:`. `touch:` would also grow the ones in a menu
  that was asked to stay floating.
- **Motion is CSS transitions**, from `overlayMotion.ts`: `starting:` for entering, `data-[state=closed]:`
  for leaving. bits-ui waits for the transitions of the content element itself, not for those inside it.
  Under reduced motion only the fade is left.
- **The back stack never goes back by itself.** An overlay closed some other way leaves its history entry
  for the next one, and a later Back skips it. Going back at once could undo the navigation that the same
  press started.
- **`--bottom-bar-height`** on the root element is how tall the bar at the window's bottom is, set by
  `bottomBar.ts`. Whatever sits or scrolls at the bottom reads it with a fallback of `0px`.
- **A drag that shares its finger with scrolling** (a sheet, a pull, a swiped row) goes through
  `trackDrag` in `src/lib/drag.ts`, which decides between the two. `data-no-drag` keeps it off an element.
- **No comments among a tag's attributes.** Svelte 5.33, the oldest the package allows, can't read them,
  and the check here runs on a newer one.

## What does not belong here

Anything that names a product, outside `ky`. An application's currency format, its member shell,
its navigation and its fixtures stay in the application. The test for the core is whether a
component would mean anything to an application of another kind; `market` holds what only makes
sense to one that trades, and `ky` what names K/Y's own services.

## Imports are relative and carry `.js`

Inside `src/lib` there is no `$lib` alias — this package has no SvelteKit. `import { cn }
from './cn.js'`, pointing at `cn.ts`, because that is the name svelte-package emits and what
the extension has to say for the output to resolve as ESM.

## The Svelte MCP server

Worth using where it is available: `list-sections` to find documentation, `get-documentation` to
read it, `svelte-autofixer` on any Svelte code before you hand it over.
