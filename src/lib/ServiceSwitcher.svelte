<script lang="ts">
	import Menu from './Menu.svelte';
	import MenuItem from './MenuItem.svelte';
	import { cn } from './cn.js';
	import * as ky from './services.js';
	import type { Service } from './services.js';

	interface Props {
		/** The id of the service this page belongs to, from `services`. */
		current: string;
		/** The services the menu lists, in order. */
		services?: readonly Service[];
		/** The suite's name, shown in front of every service's. */
		brand?: string;
		class?: string;
	}

	let { current, services = ky.services, brand = 'K/Y', class: className }: Props = $props();

	let open = $state(false);
	let currentService = $derived(services.find((service) => service.id === current));

	// Read only while the menu is open, which is always in the browser.
	let entries = $derived(
		open
			? services.map((service) => ({
					service,
					url: service.id === current ? null : ky.serviceUrl(service, window.location)
				}))
			: []
	);
	let unreachable = $derived(entries.some((entry) => entry.service.id !== current && !entry.url));
</script>

<Menu
	bind:open
	label="Switch service"
	align="start"
	class={cn(
		'h-auto shrink-0 gap-1 border-0 bg-transparent px-0 text-2xs tracking-wide text-ink-muted uppercase',
		'hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple',
		className
	)}
>
	{#snippet trigger()}
		<span>
			{#if brand}<span class="font-medium text-ink">{brand}</span>{/if}
			{currentService?.name ?? current}
		</span>
		<!-- Drawn here, like `Select`'s caret: this package depends on no icon set. -->
		<svg
			viewBox="0 0 12 12"
			class="size-2.5 shrink-0 stroke-current"
			fill="none"
			stroke-width="1.6"
			aria-hidden="true"
		>
			<path d="M3 4.5 6 7.5 9 4.5" />
		</svg>
	{/snippet}

	{#each entries as { service, url } (service.id)}
		{@const isCurrent = service.id === current}
		<MenuItem
			disabled={!isCurrent && !url}
			class={cn(isCurrent && 'text-ink')}
			href={url ?? undefined}
		>
			<svg
				viewBox="0 0 12 12"
				class="size-3 shrink-0 stroke-ink"
				class:invisible={!isCurrent}
				fill="none"
				stroke-width="1.6"
				aria-hidden="true"
			>
				<path d="M2.5 6.25 5 8.75 9.5 3.75" />
			</svg>
			<span class="min-w-0 truncate">
				{#if brand}<span class="text-ink">{brand}</span>{/if}
				{service.name}
				{#if isCurrent}<span class="sr-only">(current)</span>{/if}
			</span>
		</MenuItem>
	{/each}
	{#if unreachable}
		<p class="max-w-56 px-2 pt-1 pb-1.5 text-2xs text-ink-muted">
			Other services need a subdomain; this page has none.
		</p>
	{/if}
</Menu>
