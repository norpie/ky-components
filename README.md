# ky-components

K/Y Group's Svelte component library: the primitives, the design tokens they are written in,
and the colour-scheme mechanism that resolves them. Svelte 5 runes, Tailwind CSS 4, bits-ui
for behaviour. No SvelteKit — a host supplies the framework.

It names no product, so any Svelte 5 and Tailwind 4 host can use it.

## Using it

```sh
npm install ../path/to/ky-components
```

Two things have to happen in the host. Import the stylesheet after Tailwind:

```css
/* app.css */
@import 'tailwindcss';
@import 'ky-components/styles.css';
```

and put the tooltip provider above anything that renders an `IconButton`:

```svelte
<script>
	import { TooltipProvider } from 'ky-components';
</script>

<TooltipProvider>
	{@render children()}
</TooltipProvider>
```

The stylesheet is not optional and is not a theme. Every component here is written in token
utilities — `bg-surface-raised`, `text-ink-muted`, `rounded-control` — so without it they render as
unstyled markup. It carries the palette, the type scale, the fonts, the control defaults,
and the `@source` glob Tailwind needs to find class names inside `node_modules`.

## What is in it

|            |                                                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Actions    | `Button`, `IconButton`, `TextAction`                                                                                                       |
| Structure  | `Panel`, `Eyebrow`, `Modal`, `ConfirmDialog`, `TooltipProvider`                                                                            |
| Navigation | `Tabs`, `TabPanel`, `SegmentedControl`, `Menu`, `MenuItem`, `MenuRadioGroup`, `MenuRadioItem`, `MenuSeparator`, `Pager`, `ServiceSwitcher` |
| Forms      | `Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `Combobox`                                                                             |
| Data       | `Table`, `Th`, `Td`, `RecordList`, `DescriptionList`, `Meter`, `StatusBadge`, `OrderBook`                                                  |
| Feedback   | `Alert`, `Spinner`, `Skeleton`, `SkeletonRows`                                                                                             |
| Helpers    | `cn`, `iconButtonClass`, `theme`, `themes`, `themeBootScript`, `THEME_STORAGE_KEY`, `serviceUrl`                                           |

Icons are not a dependency. `IconButton` and `SegmentedControl` take a component matching
`IconProps`, which phosphor-svelte's icons satisfy, so a host picks its own icon set.

## The service switcher

`ServiceSwitcher` is a console's name at the left of its navbar, as a menu of its sibling
applications. A host passes the list, its own service's id and the suite's name:

```svelte
<ServiceSwitcher
	current="crm"
	brand="Acme"
	services={[{ id: 'crm', name: 'CRM', subdomain: 'crm' }]}
/>
```

Each link is built by `serviceUrl` from the current page: the service's subdomain on the
page's parent domain, with the same protocol and port, so `assets.ky.test` links to
`https://bi.ky.test/`. A page on a host with fewer than three labels or on an IP address
(`localhost`, `myhost.local:5173`) has no sibling services, and the menu shows them
disabled with a note. The list is of the exported `Service` type; the package keeps none of
its own.

## The theme

`theme` is the colour-scheme holder: `theme.current` reads it, `theme.set('dark')` writes
`data-theme` on the document and stores the choice. The palette resolves through
`light-dark()`, so `data-theme` is the only lever and nothing outside this package needs to
know the attribute's name.

`themeBootScript` is the inline script that applies the stored choice before first paint. It
has to run in `<head>` before any module loads, which no import can reach, so it is handed
out as a string for a host to substitute into its HTML. Doing that rather than letting each
host write its own copy is what keeps the `ky-theme` storage key stated once — when two
copies disagree the OS palette flashes over the member's choice on every load and nothing
errors.

## Commands

```sh
npm run dev       # the showcase site on http://127.0.0.1:5175/
npm run build     # svelte-package (src/lib -> dist), then the showcase site
npm run check     # svelte-check, then the showcase's page coverage; must be clean
npm run lint      # prettier --check and eslint, must be clean
npm run format    # prettier --write
```

`prepare` runs `build`, so a host that installs this by path gets `dist/` built as part of
its own `npm install`. While editing the library, run `npm run build` here — a host's dev
server reads `dist/`, not `src/`.

## The showcase

`npm run dev` serves a documentation site for the package on `http://127.0.0.1:5175/`, and
at `https://components.ky.test/` through a local proxy: a page per export with live
examples, their source and a props table, a tokens page, and the theme switch in its header.
It is a Vite app in `showcase/` that imports `ky-components` from `src/lib` directly, so an
edit to a component shows up without a build. The props tables and the tokens page are read
from the source files as they are served, and `npm run check` fails when an export has no
page.

The site is development tooling. Its dependencies are dev dependencies, and `dist/` and the
package's `exports` are the same with or without it.

Conventions are in [AGENTS.md](AGENTS.md).
