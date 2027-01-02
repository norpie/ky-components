<script lang="ts">
	import tokens, { type Token } from 'virtual:ky-tokens';
	import variants from 'virtual:ky-variants';
	import { libraryTheme } from '../libraryTheme.svelte.js';
	import Prose from './Prose.svelte';

	const colors = tokens.filter((t) => t.kind === 'color');
	const canvas = colors.find((t) => t.name === 'color-canvas');
	const text = tokens.filter((t) => t.kind === 'text');
	const fonts = tokens.filter((t) => t.kind === 'font');
	const radii = tokens.filter((t) => t.kind === 'radius');
	const shadows = tokens.filter((t) => t.kind === 'shadow');
	const spacing = tokens.find((t) => t.name === 'spacing');
	const sizes = tokens.filter(
		(t) => t.kind === 'container' || (t.kind === 'spacing' && t.name !== 'spacing')
	);
	const durations = tokens.filter((t) => t.kind === 'duration');
	const easings = tokens.filter((t) => t.kind === 'ease');
	const slow = durations.find((t) => t.name === 'transition-duration-slow');

	const groups: { title: string; description: string; match: (name: string) => boolean }[] = [
		{
			title: 'Surfaces',
			description:
				'Backgrounds, in order. `canvas` is the page and `chrome` is for sidebars, code blocks and read-only fields. `surface-raised` is for previews and floating layers, and is drawn with a `line` border. `surface-strong` is for hover fills and tracks, `surface-selected` for the pressed segment of a segmented control and `surface-active` for a pressed button. `field` fills inputs, selects, checkboxes and radios, `disabled` a disabled button and `skeleton` the bars of a `Skeleton`.',
			match: (n) =>
				['canvas', 'chrome', 'field', 'disabled', 'skeleton'].includes(n) ||
				n.startsWith('surface-')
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
			match: (n) => n === 'line' || n === 'line-strong'
		},
		{
			title: 'Accent',
			description:
				'`accent` fills primary actions and what is selected or on, and carries `on-accent`; `accent-hover` and `accent-active` are its hover and pressed fills. `accent-ink` is the accent as text or an icon, `focus` the focus ring, and `link` the colour of links and of the accent `TextAction`.',
			match: (n) =>
				[
					'accent',
					'accent-hover',
					'accent-active',
					'on-accent',
					'accent-ink',
					'focus',
					'link'
				].includes(n)
		},
		{
			title: 'Status',
			description:
				'Text colours for gain and loss (`green` and `red`) and for a warning (`amber`). `green-dot`, `red-dot` and `amber-dot` are for a small dot beside a label, never for text.',
			match: (n) => ['green', 'red', 'amber'].includes(n) || n.endsWith('-dot')
		},
		{
			title: 'Fills',
			description:
				'The fills of the Buy and Sell buttons, which carry `on-fill`, and of a button that deletes or overwrites, which carries `on-danger`.',
			match: (n) => /^(green-fill|red-fill|danger)/.test(n) || n === 'on-fill' || n === 'on-danger'
		},
		{
			title: 'Soft accents',
			description:
				'Translucent tints of the accents, for badge backgrounds and highlights. They work on any surface.',
			match: (n) => n.endsWith('-soft')
		},
		{
			title: 'Rows',
			description: 'The fill of a selected row, and of the row a link points at.',
			match: (n) => n.startsWith('row-')
		},
		{
			title: 'Chat bubbles',
			description:
				'The ground of a chat message from someone else (`bubble`) and of the reader’s own (`bubble-own`), each with its text colour.',
			match: (n) => n.includes('bubble')
		},
		{
			title: 'Over pictures',
			description:
				'Behind and on controls and captions that sit on a picture or a video, in either scheme.',
			match: (n) => n.startsWith('overlay') || n === 'on-overlay'
		},
		{
			title: 'Chart series',
			description:
				'Assigned in this order and never cycled. Some are under 3:1 on white, so a chart also labels its series.',
			match: (n) => n.startsWith('series-')
		}
	];

	const grouped = (() => {
		const current = colors.filter((t) => !t.deprecated);
		const shown: string[] = [];
		const result = groups.map((group) => {
			const items = current.filter((t) => group.match(t.name.slice('color-'.length)));
			shown.push(...items.map((t) => t.name));
			return { title: group.title, description: group.description, items };
		});
		result.push(
			{
				title: 'Old names',
				description:
					'Names from before tokens were named by role. `styles.css` keeps them and `tokens.css` does not have them; use the name given.',
				items: colors.filter((t) => t.deprecated)
			},
			{
				title: 'Other',
				description:
					'Utility colours: the modal scrim, the panel shadow tint, white, transparent and current.',
				items: current.filter((t) => !shown.includes(t.name))
			}
		);
		return result.filter((group) => group.items.length > 0);
	})();

	const rootPx = 16;

	function value(token: Token): string {
		return token.values[libraryTheme.current];
	}

	const byName = new Map(tokens.map((t) => [`--${t.name}`, t]));

	// A value can name other tokens, such as `color-mix()` on the accent or an old name. Following
	// them all keeps a sample in its own scheme and theme.
	function resolved(token: Token): string {
		let result = value(token);
		for (;;) {
			const next = result.replace(/var\((--[\w-]+)\)/g, (read, name) => {
				const found = byName.get(name);
				return found ? value(found) : read;
			});
			if (next === result) return result;
			result = next;
		}
	}

	function replacement(token: Token): string {
		return value(token).replace(/^var\((.+)\)$/, '$1');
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
	<Prose
		text="Every colour, size, radius and shadow in `src/lib/tokens.css`, read from its `@theme` block, with the values of the picked theme from `src/lib/themes/`."
	/>
</p>

<h2 id="colours" class={heading}>Colours</h2>
<p class="mt-2 text-sm text-ink-muted">
	<Prose
		text="Each colour is written once with `light-dark()`. The two columns render the same token under `color-scheme: light` and `color-scheme: dark`, each on that scheme's canvas."
	/>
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
				<div class="font-mono text-2xs break-words text-ink-muted">{value(token)}</div>
				{#if token.deprecated}
					<div class="text-2xs break-words text-ink-muted">
						<Prose text={`Use \`${replacement(token)}\``} />
					</div>
				{/if}
			</div>
			{#each sides as side (side)}
				<div
					class="flex items-center rounded-control border border-line p-2"
					style:color-scheme={side}
					style:background={canvas && resolved(canvas)}
				>
					<div
						class="h-8 w-full rounded-control border border-line"
						style:background={resolved(token)}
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
	<Prose
		text="Use the named utilities, such as `text-sm`, and let the line height come with them."
	/>
</p>
<div class="mt-4 flex flex-col divide-y divide-line border-y border-line">
	{#each text as token (token.name)}
		<div class="grid grid-cols-[9rem_minmax(0,1fr)] items-baseline gap-4 py-2">
			<div class="font-mono text-xs text-ink-muted">
				<div class="text-ink">--{token.name}</div>
				<div>{value(token)} / {fmt(px(value(token)))}px</div>
				{#if token.lineHeight}<div>line height {token.lineHeight}</div>{/if}
			</div>
			<div
				class="min-w-0 truncate text-ink"
				style:font-size={value(token)}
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
			<div class="font-mono text-xs text-ink-muted">--{token.name}: {value(token)}</div>
			<div class="mt-1 text-xl text-ink" style:font-family={resolved(token)}>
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
				{value(token)} / {fmt(px(resolved(token)))}px
			</div>
			{#if token.deprecated}
				<div class="text-2xs text-ink-muted">
					<Prose text={`Use \`${replacement(token)}\``} />
				</div>
			{/if}
		</div>
	{/each}
	{#each shadows as token (token.name)}
		<div>
			<div
				class="h-16 w-28 rounded-panel border border-line bg-surface-raised"
				style:box-shadow={resolved(token)}
			></div>
			<div class="mt-2 font-mono text-xs text-ink">--{token.name}</div>
			<div class="max-w-56 font-mono text-2xs break-words text-ink-muted">{value(token)}</div>
		</div>
	{/each}
</div>

<h2 id="spacing" class={heading}>Spacing</h2>
{#if spacing}
	{@const step = px(value(spacing))}
	{@const note = `\`--spacing\` is ${value(spacing)}, which is ${fmt(step)}px at a ${rootPx}px root. A utility's number multiplies it, so \`p-4\` is ${fmt(step * 4)}px, and quarter steps such as \`p-4.5\` keep the grid fine enough for dense chrome. Reach for the scale rather than an arbitrary value.`}
	<p class="mt-2 text-sm text-ink-muted">
		<Prose text={note} />
	</p>
	<div class="mt-4 flex flex-col gap-1.5">
		{#each multipliers as n (n)}
			<div class="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3">
				<div class="font-mono text-xs text-ink-muted">
					<span class="text-ink">{n}</span>
					{fmt(step * n)}px
				</div>
				<div class="h-3 rounded-control bg-accent" style:width="calc({value(spacing)} * {n})"></div>
			</div>
		{/each}
	</div>
{/if}

<h2 id="fixed-sizes" class={heading}>Fixed sizes</h2>
<p class="mt-2 text-sm text-ink-muted">
	<Prose
		text="Sizes that do not follow `--spacing`: the smallest touch target, what a phone's notch and gesture bar cover, and how wide a chat grows."
	/>
</p>
<div class="mt-4 flex flex-col divide-y divide-line border-y border-line">
	{#each sizes as token (token.name)}
		<div class="flex flex-wrap justify-between gap-x-4 py-2 font-mono text-xs">
			<div class="text-ink">--{token.name}</div>
			<div class="min-w-0 break-words text-ink-muted">{value(token)}</div>
		</div>
	{/each}
</div>

<h2 id="motion" class={heading}>Motion</h2>
<p class="mt-2 text-sm text-ink-muted">
	<Prose
		text="Durations, as `duration-fast`, and easings, as `ease-enter`. Hover or focus an easing to see its bar move."
	/>
</p>
<div class="mt-4 flex flex-col divide-y divide-line border-y border-line">
	{#each durations as token (token.name)}
		<div class="flex flex-wrap justify-between gap-x-4 py-2 font-mono text-xs">
			<div class="text-ink">--{token.name}</div>
			<div class="text-ink-muted">{value(token)}</div>
		</div>
	{/each}
	{#each easings as token (token.name)}
		<button
			type="button"
			class="group grid w-full cursor-default grid-cols-[minmax(0,1fr)_8rem] items-center gap-4 py-2 text-left font-mono text-xs"
		>
			<span class="min-w-0">
				<span class="block text-ink">--{token.name}</span>
				<span class="block break-words text-ink-muted">{value(token)}</span>
			</span>
			<span class="relative block h-3 rounded-control bg-surface-strong">
				<span
					class="absolute inset-y-0 left-0 w-4 rounded-control bg-accent transition-[left,translate] group-hover:left-full group-hover:-translate-x-full group-focus-visible:left-full group-focus-visible:-translate-x-full"
					style:transition-duration={slow && value(slow)}
					style:transition-timing-function={resolved(token)}
				></span>
			</span>
		</button>
	{/each}
</div>

<h2 id="variants" class={heading}>Variants</h2>
<p class="mt-2 text-sm text-ink-muted">
	<Prose text="Prefixes for a utility, as in `touch:min-h-touch`." />
</p>
<div class="mt-4 flex flex-col divide-y divide-line border-y border-line">
	{#each variants as variant (variant.name)}
		<div class="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-2 font-mono text-xs">
			<div class="text-ink">{variant.name}</div>
			<div class="min-w-0 break-words text-ink-muted">@media {variant.query}</div>
		</div>
	{/each}
</div>
