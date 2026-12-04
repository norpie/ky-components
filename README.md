# ky-components

K/Y Group's Svelte component library: the primitives, the design tokens they are written in,
and the colour-scheme mechanism that resolves them. Svelte 5 runes, Tailwind CSS 4, bits-ui
for behaviour. No SvelteKit — a host supplies the framework.

It was extracted from one of K/Y's applications.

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
utilities — `bg-surface`, `text-ink-muted`, `rounded-soft` — so without it they render as
unstyled markup. It carries the palette, the type scale, the fonts, the control defaults,
and the `@source` glob Tailwind needs to find class names inside `node_modules`.

## What is in it

|            |                                                                                         |
| ---------- | --------------------------------------------------------------------------------------- |
| Actions    | `Button`, `IconButton`, `TextAction`                                                    |
| Structure  | `Panel`, `PageHeader`, `Eyebrow`, `Modal`, `TooltipProvider`                            |
| Navigation | `Tabs`, `TabPanel`, `SegmentedControl`, `ServiceSwitcher`                               |
| Forms      | `Field`, `Input`, `Select`                                                              |
| Data       | `Table`, `Th`, `Td`, `Meter`, `StatusBadge`, `OrderBook`                                |
| Helpers    | `cn`, `iconButtonClass`, `theme`, `themes`, `themeBootScript`, `services`, `serviceUrl` |

Icons are not a dependency. `IconButton` and `SegmentedControl` take a component matching
`IconProps`, which phosphor-svelte's icons satisfy, so a host picks its own icon set.

## The service switcher

`ServiceSwitcher` is the "K/Y <app>" label at the left of a console's navbar, as a menu of
every K/Y service. A host passes its own service's id:

```svelte
<ServiceSwitcher current="bi" />
```

Each link is built by `serviceUrl` from the current page: the service's subdomain on the
page's parent domain, with the same protocol and port, so `assets.ky.test` links to
`https://bi.ky.test/`. A page on a host with fewer than three labels or on an IP address
(`localhost`, `myhost.local:5173`) has no sibling services, and the menu shows them
disabled with a note. A new service is one entry in `src/lib/services.ts`.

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
npm run build     # svelte-package: src/lib -> dist
npm run check     # svelte-check, must be clean
npm run lint      # prettier --check and eslint, must be clean
npm run format    # prettier --write
```

`prepare` runs `build`, so a host that installs this by path gets `dist/` built as part of
its own `npm install`. While editing the library, run `npm run build` here — a host's dev
server reads `dist/`, not `src/`.

There is no showcase application yet. The application it came from is the only place these render.

Conventions are in [AGENTS.md](AGENTS.md).
