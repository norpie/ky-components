<script lang="ts">
	import { cn } from './cn.js';
	import TabLabel from './TabLabel.svelte';
	import TabStrip from './TabStrip.svelte';
	import TabTip from './TabTip.svelte';
	import type { LinkTabItem } from './types.js';

	interface Props {
		items: LinkTabItem[];
		/**
		 * The `href` of the page that is open. The app decides which that is, since a tab can cover
		 * the pages under it.
		 */
		current?: string;
		/** The accessible name of the navigation. */
		label: string;
		/**
		 * Hides the label of every tab that has an icon, which keeps it as its name and shows it in a
		 * tooltip. `'narrow'` does so only while the labelled tabs don't fit the strip. Set either
		 * way, the app needs a `TooltipProvider` above, as for `IconButton`. Use `'narrow'` rather
		 * than switching between `false` and `true` yourself, which loses the keyboard focus.
		 */
		iconOnly?: boolean | 'narrow';
		class?: string;
		listClass?: string;
	}

	let { items, current, label, iconOnly = false, class: className, listClass }: Props = $props();

	let list = $state<HTMLElement | null>(null);
</script>

<nav aria-label={label} class={className}>
	<TabStrip strip={list} {items} variant="inline" {iconOnly} {listClass}>
		{#snippet children(strip)}
			<!-- The `tabindex` is -1 or none; Svelte can't tell from the expression. -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<div
				bind:this={list}
				class={strip.class}
				style={strip.style}
				onscroll={strip.onscroll}
				tabindex={strip.scrolls ? -1 : undefined}
				onfocusin={(event) => {
					// Firefox gives a scroll container a Tab stop of its own, hence the `tabindex`.
					if (event.target === event.currentTarget) return;
					// Not for a pointer's focus, where moving the link would lose the click.
					const link = event.target as HTMLElement;
					if (link.matches(':focus-visible')) strip.reveal(link);
				}}
			>
				{@render strip.marker()}
				{#each items as item (item.href)}
					{@const bare = strip.iconic && !!item.icon}
					<TabTip
						tip={iconOnly !== false && !!item.icon}
						shown={bare}
						label={item.label}
						attributes={{
							href: item.href,
							'aria-current': item.href === current ? 'page' : undefined,
							'data-state': item.href === current ? 'active' : 'inactive',
							class: cn(strip.itemClass(!!item.icon), 'content-center text-center')
						}}
					>
						{#snippet element(attributes)}
							<a {...attributes}>
								<TabLabel
									icon={item.icon}
									label={item.label}
									badge={item.badge}
									collapsible={iconOnly !== false && !!item.icon}
									hidden={bare}
								/>
							</a>
						{/snippet}
					</TabTip>
				{/each}
			</div>
		{/snippet}
	</TabStrip>
</nav>
