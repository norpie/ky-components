<script lang="ts">
	import { cn } from './cn.js';
	import TabStrip from './TabStrip.svelte';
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
		class?: string;
		listClass?: string;
	}

	let { items, current, label, class: className, listClass }: Props = $props();

	let list = $state<HTMLElement | null>(null);
</script>

<nav aria-label={label} class={className}>
	<TabStrip strip={list} {items} variant="inline" {listClass}>
		{#snippet children(strip)}
			<div
				bind:this={list}
				class={strip.class}
				style={strip.style}
				onscroll={strip.onscroll}
				onfocusin={(event) => {
					// Not for a pointer's focus, where moving the link would lose the click.
					const link = event.target as HTMLElement;
					if (link.matches(':focus-visible')) strip.reveal(link);
				}}
			>
				{@render strip.marker()}
				{#each items as item (item.href)}
					<a
						href={item.href}
						aria-current={item.href === current ? 'page' : undefined}
						data-state={item.href === current ? 'active' : 'inactive'}
						class={cn(strip.itemClass, 'content-center text-center')}
					>
						{item.label}
						{#if item.badge !== undefined}
							<span class="ml-1.5 text-xs text-ink-muted tabular-nums">
								{item.badge}
							</span>
						{/if}
					</a>
				{/each}
			</div>
		{/snippet}
	</TabStrip>
</nav>
