<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { HTMLLiAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import type { IconProps } from '../types.js';

	interface Props extends HTMLLiAttributes {
		href: string;
		label: string;
		/** Drawn filled while current. */
		icon?: Component<IconProps>;
		/** The place that is open: marked `aria-current="page"`. */
		current?: boolean;
		/** A few words at the end of the row, such as how much is there. */
		note?: string;
		/** A number that asks for attention. Zero draws nothing. */
		count?: number;
		/** What is counted: "2 invites". */
		countLabel?: string;
		/** At the end of the row, outside the link, such as a grip for rearranging. */
		action?: Snippet;
	}

	let {
		href,
		label,
		icon: Icon,
		current = false,
		note,
		count,
		countLabel,
		action,
		class: className,
		...rest
	}: Props = $props();

	const counted = $derived(count !== undefined && count > 0);
</script>

<!--
@component
One row of a `PlaceMenu`: a link to a place. Put it in a `PlaceMenuGroup`.
-->

<li
	{...rest}
	class={cn(
		'flex min-w-0 items-center rounded-control',
		current ? 'bg-accent-soft text-accent-ink' : 'text-ink hover:bg-surface-hover',
		className
	)}
>
	<a
		{href}
		aria-current={current ? 'page' : undefined}
		class="flex min-h-[max(--spacing(10),var(--touch-size,0px))] min-w-0 flex-1 items-center gap-3 rounded-control px-2 py-1"
	>
		{#if Icon}
			<span
				aria-hidden="true"
				class={cn('flex shrink-0 *:size-5', current ? 'text-accent-ink' : 'text-ink-muted')}
			>
				<Icon weight={current ? 'fill' : 'light'} />
			</span>
		{/if}
		<span class="min-w-0 flex-1 truncate text-sm font-medium">{label}</span>
		{#if note}
			<span class="shrink-0 text-xs text-ink-muted tabular-nums">{note}</span>
		{/if}
		{#if counted}
			<span
				aria-hidden="true"
				data-tv-keep
				class="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-[calc(var(--radius-control)-2px)] bg-accent px-1 text-2xs font-semibold text-on-accent tabular-nums"
			>
				{(count as number) > 99 ? '99+' : count}
			</span>
			<span class="sr-only top-0 left-0">{[count, countLabel].filter(Boolean).join(' ')}</span>
		{/if}
	</a>
	{#if action}
		<span class="flex shrink-0 items-center">{@render action()}</span>
	{/if}
</li>
