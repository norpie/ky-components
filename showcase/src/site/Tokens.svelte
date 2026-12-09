<script lang="ts">
	import tokens from 'virtual:ky-tokens';
	import Prose from './Prose.svelte';

	// The swatches and samples use each token's own value rather than `var(--token)`: Tailwind
	// emits a theme variable only when a utility uses it, so a token no component happens to
	// use would otherwise render empty here.

	const colors = $derived(tokens.filter((t) => t.kind === 'color'));
	const text = $derived(tokens.filter((t) => t.kind === 'text'));
	const fonts = $derived(tokens.filter((t) => t.kind === 'font'));
	const radii = $derived(tokens.filter((t) => t.kind === 'radius'));
	const shadows = $derived(tokens.filter((t) => t.kind === 'shadow'));
	const spacing = $derived(tokens.find((t) => t.kind === 'spacing'));

	const groups: { title: string; description: string; match: (name: string) => boolean }[] = [
		{
			title: 'Surfaces',
			description:
				'Backgrounds, in order. `canvas` is the page and `chrome` is for sidebars, code blocks and read-only fields. `surface-raised` is for panels, inputs, previews and floating layers, and is drawn with a `line` border. `surface-strong` is for hover fills and tracks, and `surface-selected` for the pressed segment of a segmented control. `surface` is a deprecated alias of `chrome`.',
			match: (n) => n === 'canvas' || n === 'chrome' || n.startsWith('surface')
		},
		{
			title: 'Ink',
			description:
				'Text. `ink` is body text and `ink-muted` is secondary text and captions. `ink-faint` is for disabled text only.',
			match: (n) => n === 'ink' || n === 'ink-muted' || n === 'ink-faint'
		},
		{
			title: 'Lines',
			description:
				'Borders and dividers. `line` is the default, and `line-strong` is the firmer border of a control or a hovered element.',
			match: (n) => n.startsWith('line')
		},
		{
			title: 'Accents',
			description:
				'`purple` fills primary actions and focus rings and carries white text, and `purple-hover` is its hover fill. `purple-ink` is purple as text or an icon, for a selected item. `link` is the colour of links and of the accent `TextAction`.',
			match: (n) => ['purple', 'purple-hover', 'purple-ink', 'link'].includes(n)
		},
		{
			title: 'Status',
			description:
				'Text colours for gain and loss (`green` and `red`) and for a warning (`amber`).',
			match: (n) => ['green', 'red', 'amber'].includes(n)
		},
		{
			title: 'Buy and sell fills',
			description:
				'The fills of the Buy and Sell buttons, which carry white text. They are darker than `green` and `red` in the dark scheme so the text stays readable.',
			match: (n) => n === 'green-fill' || n === 'red-fill'
		},
		{
			title: 'Soft accents',
			description:
				'Translucent tints of the accents, for badge backgrounds and highlights. They work on any surface.',
			match: (n) => n.endsWith('-soft')
		}
	];

	const grouped = $derived.by(() => {
		const shown: string[] = [];
		const result = groups.map((group) => {
			const items = colors.filter((t) => group.match(t.name.slice('color-'.length)));
			shown.push(...items.map((t) => t.name));
			return { title: group.title, description: group.description, items };
		});
		result.push({
			title: 'Other',
			description:
				'Utility colours: the modal scrim, the panel shadow tint, white, transparent and current.',
			items: colors.filter((t) => !shown.includes(t.name))
		});
		return result.filter((group) => group.items.length > 0);
	});

	const rootPx = 16;

	// An alias such as `--radius-soft: var(--radius-control)` shows the value it resolves to.
	function resolved(token: { value: string }): string {
		const alias = /^var\(--(.+)\)$/.exec(token.value);
		return alias ? (tokens.find((t) => t.name === alias[1])?.value ?? token.value) : token.value;
	}

	function px(value: string): number {
		const rem = /^([\d.]+)rem$/.exec(value);
		return rem ? Number(rem[1]) * rootPx : NaN;
	}

	function fmt(value: number): string {
		return String(Math.round(value * 100) / 100);
	}

	const multipliers = [0.25, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16];

	const heading = 'mt-10 text-2xl font-semibold text-ink';
	const sides = ['light', 'dark'] as const;
</script>

<h1 class="text-4xl font-semibold text-ink">Tokens</h1>
<p class="mt-2 text-base text-ink-muted">
	Every colour, size, radius and shadow in <code class="font-mono text-xs text-ink">
		src/lib/styles.css
	</code>
	, read from its
	<code class="font-mono text-xs text-ink">@theme</code>
	block.
</p>

<h2 id="colours" class={heading}>Colours</h2>
<p class="mt-2 text-sm text-ink-muted">
	Each colour is written once with <code class="font-mono text-xs text-ink">light-dark()</code>
	. The two columns render the same token under
	<code class="font-mono text-xs text-ink">color-scheme: light</code>
	and
	<code class="font-mono text-xs text-ink">color-scheme: dark</code>
	, each on that scheme's canvas.
</p>

{#each grouped as group (group.title)}
	<h3
		id="colours-{group.title.toLowerCase().replace(/ /g, '-')}"
		class="mt-6 mb-2 text-base font-medium text-ink"
	>
		{group.title}
	</h3>
	<p class="mb-3 text-sm text-ink-muted"><Prose text={group.description} /></p>
	<div
		class="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-2"
	>
		{#each group.items as token (token.name)}
			<div class="min-w-0">
				<div class="font-mono text-xs break-words text-ink">--{token.name}</div>
				<div class="font-mono text-2xs break-words text-ink-muted">{token.value}</div>
			</div>
			{#each sides as side (side)}
				<div
					class="flex items-center rounded-control border border-line bg-canvas p-2"
					style:color-scheme={side}
				>
					<div
						class="h-8 w-full rounded-control border border-line"
						style:background={token.value}
						title="{token.name}, {side}"
					></div>
				</div>
			{/each}
		{/each}
	</div>
{/each}

<h2 id="type-scale" class={heading}>Type scale</h2>
<p class="mt-2 text-sm text-ink-muted">
	Sizes are written in rem against the browser's root size, so they follow the user's font setting.
	Use the named utilities, such as <code class="font-mono text-xs text-ink">text-sm</code>
	, and let the line height come with them.
</p>
<div class="mt-4 flex flex-col divide-y divide-line border-y border-line">
	{#each text as token (token.name)}
		<div class="grid grid-cols-[9rem_minmax(0,1fr)] items-baseline gap-4 py-2">
			<div class="font-mono text-xs text-ink-muted">
				<div class="text-ink">--{token.name}</div>
				<div>{token.value} / {fmt(px(token.value))}px</div>
				{#if token.lineHeight}<div>line height {token.lineHeight}</div>{/if}
			</div>
			<div
				class="min-w-0 truncate text-ink"
				style:font-size={token.value}
				style:line-height={token.lineHeight}
			>
				Dense tables and panels read at a glance
			</div>
		</div>
	{/each}
</div>

<h2 id="fonts" class={heading}>Fonts</h2>
<div class="mt-4 flex flex-col gap-3">
	{#each fonts as token (token.name)}
		<div>
			<div class="font-mono text-xs text-ink-muted">--{token.name}: {token.value}</div>
			<div class="mt-1 text-xl text-ink" style:font-family={token.value}>
				The quick brown fox jumps over the lazy dog 0123456789
			</div>
		</div>
	{/each}
</div>

<h2 id="radius-and-shadow" class={heading}>Radius and shadow</h2>
<div class="mt-4 flex flex-wrap gap-6">
	{#each radii as token (token.name)}
		<div>
			<div
				class="h-16 w-28 border border-line-strong bg-surface-raised"
				style:border-radius={resolved(token)}
			></div>
			<div class="mt-2 font-mono text-xs text-ink">--{token.name}</div>
			<div class="font-mono text-2xs text-ink-muted">
				{token.value} / {fmt(px(resolved(token)))}px
			</div>
		</div>
	{/each}
	{#each shadows as token (token.name)}
		<div>
			<div
				class="h-16 w-28 rounded-panel border border-line bg-surface-raised"
				style:box-shadow={token.value}
			></div>
			<div class="mt-2 font-mono text-xs text-ink">--{token.name}</div>
			<div class="max-w-56 font-mono text-2xs break-words text-ink-muted">{token.value}</div>
		</div>
	{/each}
</div>

<h2 id="spacing" class={heading}>Spacing</h2>
{#if spacing}
	{@const step = px(spacing.value)}
	<p class="mt-2 text-sm text-ink-muted">
		<code class="font-mono text-xs text-ink">--spacing</code>
		is {spacing.value}, which is {fmt(step)}px at a {rootPx}px root. A utility's number multiplies
		it, so
		<code class="font-mono text-xs text-ink">p-4</code>
		is {fmt(step * 4)}px, and quarter steps such as
		<code class="font-mono text-xs text-ink">p-4.5</code>
		keep the grid fine enough for dense chrome. Reach for the scale rather than an arbitrary value.
	</p>
	<div class="mt-4 flex flex-col gap-1.5">
		{#each multipliers as n (n)}
			<div class="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3">
				<div class="font-mono text-xs text-ink-muted">
					<span class="text-ink">{n}</span>
					{fmt(step * n)}px
				</div>
				<div class="h-3 rounded-control bg-purple" style:width="calc({spacing.value} * {n})"></div>
			</div>
		{/each}
	</div>
{/if}
