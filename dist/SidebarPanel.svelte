<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import { rowKeys } from './choices.js';
	import { cn } from './cn.js';
	import Eyebrow from './Eyebrow.svelte';
	import { setSidebar } from './sidebar.js';
	import SidebarItem from './SidebarItem.svelte';
	import type { SidebarGroup } from './types.js';

	interface Props {
		groups: SidebarGroup[];
		label: string;
		collapsed: boolean;
		drawer: boolean;
		corner?: Snippet;
		cornerCell?: boolean;
		header?: Snippet;
		footer?: Snippet;
		/** How far the links were scrolled, kept by the owner while the drawer is closed. */
		scrollTop?: number;
		ontoggle: () => void;
		onclose: () => void;
	}

	let {
		groups,
		label,
		collapsed,
		drawer,
		corner,
		cornerCell = false,
		header,
		footer,
		scrollTop = $bindable(0),
		ontoggle,
		onclose
	}: Props = $props();

	const rail = $derived(collapsed && !drawer);
	const icons = $derived(groups.some((group) => group.links.some((link) => link.icon)));
	const visible = $derived(groups.filter((group) => group.links.length > 0));
	const id = $props.id();

	setSidebar({
		get rail() {
			return rail;
		},
		get icons() {
			return icons;
		},
		get drawer() {
			return drawer;
		},
		get collapsed() {
			return collapsed;
		},
		toggle: () => ontoggle(),
		close: () => onclose()
	});

	// The drawer is built again each time it opens, and a page loaded with a link far down the list
	// would otherwise show the list's top.
	function keepPlace(nav: HTMLElement) {
		// Untracked, or each scroll would run this again and pull the list back.
		untrack(() => {
			nav.scrollTop = scrollTop;
			const current = nav.querySelector<HTMLElement>('[aria-current="page"]');
			if (current) {
				const box = nav.getBoundingClientRect();
				const row = current.getBoundingClientRect();
				if (row.top < box.top || row.bottom > box.bottom) {
					nav.scrollTop += row.top - box.top - (box.height - row.height) / 2;
				}
			}
			scrollTop = nav.scrollTop;
		});
	}
</script>

{#if corner || (cornerCell && !drawer)}
	<!-- The drawer has the notch's padding already. -->
	<div
		class={cn(
			'flex shrink-0 border-b border-line',
			drawer ? 'h-12' : 'h-[calc(--spacing(12)+var(--spacing-safe-top))] pt-safe-top'
		)}
	>
		{@render corner?.()}
	</div>
{/if}
{#if header && !rail}
	<div class="p-3 pb-0">{@render header()}</div>
{/if}
<nav
	aria-label={label}
	class={cn('flex-1 overflow-y-auto p-3', rail && 'touch:px-1.5')}
	onscroll={(event) => (scrollTop = event.currentTarget.scrollTop)}
	{@attach keepPlace}
>
	<div class={cn('flex flex-col', rail ? 'gap-2' : 'gap-5')}>
		{#each visible as group, index (index)}
			{@const keys = rowKeys(group.links.map(({ href }) => ({ value: href })))}
			<div class={cn(rail && index > 0 && 'border-t border-line pt-2')}>
				{#if group.label}
					<div id="{id}-{index}" class={cn(rail && 'sr-only top-0 left-0')}>
						<Eyebrow class="px-2 pb-1">{group.label}</Eyebrow>
					</div>
				{/if}
				<ul
					class="flex flex-col gap-0.5"
					aria-labelledby={group.label ? `${id}-${index}` : undefined}
				>
					{#each group.links as link, i (keys[i])}
						<li>
							<SidebarItem
								href={link.href}
								label={link.label}
								icon={link.icon}
								active={link.active}
								tone={link.tone}
								count={link.count}
								countTone={link.countTone}
								onclick={() => onclose()}
							/>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</nav>
{#if footer}
	<!-- Empty in the drawer when it holds only a `SidebarToggle`. -->
	<div class={cn('border-t border-line p-3 empty:hidden', rail && 'touch:px-1.5')}>
		{@render footer()}
	</div>
{/if}
