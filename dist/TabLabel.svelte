<!-- What a tab of `Tabs` and of `LinkTabs` shows. -->
<script lang="ts">
	import type { Component } from 'svelte';
	import { cn } from './cn.js';
	import type { IconProps } from './types.js';

	interface Props {
		label: string;
		icon?: Component<IconProps>;
		badge?: string | number;
		/**
		 * The label can be hidden. It then has an element of its own in both forms: one that came and
		 * went would have the marker observe the strip anew in the middle of a resize.
		 */
		collapsible?: boolean;
		/** The label is there for a screen reader alone. */
		hidden?: boolean;
		/**
		 * In the copy that is only measured: the texts are drawn by CSS, so that a search of the page
		 * and a test don't find them twice.
		 */
		ghost?: boolean;
	}

	let {
		label,
		icon: Icon,
		badge,
		collapsible = false,
		hidden = false,
		ghost = false
	}: Props = $props();

	// The space before the badge is part of the accessible name.
	const text = $derived(badge === undefined ? label : `${label} `);
</script>

{#if Icon}
	<!-- The negative margin keeps the icon from making the line higher than one of text. -->
	<span aria-hidden="true" class={cn('-my-0.5 inline-block align-middle', !hidden && 'mr-1.5')}>
		<Icon size={17} weight="light" />
	</span>
{/if}{#if ghost}
	<span data-text={text} class="before:content-[attr(data-text)]"></span>
{:else if collapsible}
	<span class={hidden ? 'sr-only top-0 left-0' : undefined}>{text}</span>
{:else}
	{text}
{/if}{#if badge !== undefined}
	<span
		data-text={ghost ? badge : undefined}
		class={cn(
			'ml-1.5 text-xs leading-none text-ink-muted tabular-nums',
			ghost && 'before:content-[attr(data-text)]'
		)}
	>
		{ghost ? '' : badge}
	</span>
{/if}
