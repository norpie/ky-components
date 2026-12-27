<script lang="ts">
	import Menu from '../Menu.svelte';
	import MenuItem from '../MenuItem.svelte';
	import { cn } from '../cn.js';
	import { serviceUrl, type Service } from './services.js';

	interface Props {
		/** The id of the service this page belongs to, from `services`. */
		current: string;
		/** The services the menu lists, in order. */
		services: readonly Service[];
		/** The suite's name, shown in front of every service's; empty for none. */
		brand: string;
		/** On a phone and a touch screen the menu is a sheet at the bottom of the window. */
		sheet?: boolean;
		/** Whether Back closes the sheet. */
		history?: boolean;
		class?: string;
	}

	let { current, services, brand, sheet, history, class: className }: Props = $props();

	let open = $state(false);
	let currentService = $derived(services.find((service) => service.id === current));

	// Read only while the menu is open, which is always in the browser.
	let entries = $derived(
		open
			? services.map((service) => ({
					service,
					url: service.id === current ? null : serviceUrl(service, window.location)
				}))
			: []
	);
	let unreachable = $derived(entries.some((entry) => entry.service.id !== current && !entry.url));
</script>

<Menu
	bind:open
	label="Switch service"
	title="Switch service"
	align="start"
	{sheet}
	{history}
	class={cn(
		'h-(--touch-size,auto) shrink-0 gap-1 border-0 bg-transparent px-0 text-2xs tracking-wide text-ink-muted uppercase',
		'hover:text-ink',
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
		<MenuItem disabled={!isCurrent && !url} current={isCurrent} href={url ?? undefined}>
			<span class="min-w-0 truncate">
				{brand}
				{service.name}
			</span>
		</MenuItem>
	{/each}
	{#if unreachable}
		<p
			class="max-w-56 px-3 pt-1 pb-1.5 text-2xs text-ink-muted in-data-sheet:max-w-none in-data-sheet:text-xs"
		>
			Other services need a subdomain; this page has none.
		</p>
	{/if}
</Menu>
