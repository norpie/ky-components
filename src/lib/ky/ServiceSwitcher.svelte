<script lang="ts">
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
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
		/** Of the sheet's close button, which shows when it has the keyboard focus. */
		closeLabel?: string;
		class?: string;
	}

	let { current, services, brand, sheet, history, closeLabel, class: className }: Props = $props();

	let open = $state(false);
	let currentName = $derived(services.find((service) => service.id === current)?.name ?? current);
	let name = $derived([brand, currentName].filter(Boolean).join(' '));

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
	label="Switch service, {name}"
	title="Switch service"
	align="start"
	caret={false}
	{sheet}
	{history}
	{closeLabel}
	class={cn(
		'h-(--touch-size,auto) shrink-0 gap-1 border-0 bg-transparent px-0 text-2xs tracking-wide text-ink-muted uppercase',
		'hover:text-ink',
		className
	)}
>
	{#snippet trigger()}
		<span>
			{#if brand}<span class="font-medium text-ink">{brand}</span>{/if}
			{currentName}
		</span>
		<CaretDownIcon size="1.1em" weight="light" class="shrink-0" aria-hidden="true" />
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
