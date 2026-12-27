<script lang="ts">
	import { AppShell, Breadcrumb, type SidebarGroup } from 'ky-components';
	import { BottomNav } from 'ky-components/mobile';
	import BasketIcon from 'phosphor-svelte/lib/BasketIcon';
	import CalendarBlankIcon from 'phosphor-svelte/lib/CalendarBlankIcon';
	import CookingPotIcon from 'phosphor-svelte/lib/CookingPotIcon';
	import GearIcon from 'phosphor-svelte/lib/GearIcon';
	import TrayIcon from 'phosphor-svelte/lib/TrayIcon';

	const places = [
		{ href: '#week', label: 'This week', icon: CalendarBlankIcon },
		{ href: '#recipes', label: 'Recipes', icon: CookingPotIcon },
		{ href: '#shopping', label: 'Shopping', icon: BasketIcon, count: 7 }
	];
	const rest = [
		{ href: '#post', label: 'Post', icon: TrayIcon },
		{ href: '#settings', label: 'Settings', icon: GearIcon }
	];
	let current = $state('#week');

	// This site's router takes the links over, so no `hashchange` comes.
	const follow = (event: MouseEvent) => {
		const link = (event.target as Element).closest('a');
		if (link?.hash) current = link.hash;
	};

	const all = [...places, ...rest];
	const title = $derived(all.find((place) => place.href === current)?.label ?? 'This week');
	const groups: SidebarGroup[] = $derived([
		{ links: all.map((place) => ({ ...place, active: place.href === current })) }
	]);
</script>

<svelte:window onclick={follow} />

<AppShell {groups}>
	{#snippet breadcrumb()}
		<Breadcrumb crumbs={[{ label: title }]} />
	{/snippet}
	{#snippet bottom()}
		<BottomNav items={places.map((place) => ({ ...place, active: place.href === current }))} />
	{/snippet}
	<ul class="divide-y divide-line">
		{#each { length: 30 }, index (index)}
			<li class="px-4 py-3 text-sm">{title}, line {index + 1}</li>
		{/each}
	</ul>
</AppShell>
